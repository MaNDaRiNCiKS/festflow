import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireAdmin, requireUser } from "./lib/auth";
import { MAX_SEATS_PER_ORDER, parseSeatId } from "./shared/venue";

/**
 * Mock payment + order creation in one transaction.
 * Prices come from the database, never from the client.
 */
export const checkout = mutation({
  args: {
    festivalId: v.id("festivals"),
    general: v.array(v.object({ ticketTypeId: v.string(), quantity: v.number() })),
    holder: v.object({ name: v.string(), email: v.string(), phone: v.string() }),
  },
  handler: async (ctx, { festivalId, general, holder }) => {
    const { subject: userId } = await requireUser(ctx);
    const festival = await ctx.db.get(festivalId);
    if (!festival) throw new ConvexError("Фестиваль не знайдено");
    if (holder.name.trim().length < 2) throw new ConvexError("Вкажіть ім'я");
    if (!/^\S+@\S+\.\S+$/.test(holder.email)) throw new ConvexError("Некоректний email");

    const now = Date.now();
    const held = (
      await ctx.db
        .query("seatHolds")
        .withIndex("by_user_festival", (q) => q.eq("userId", userId).eq("festivalId", festivalId))
        .collect()
    ).filter((h) => h.status === "held" && h.expiresAt > now);

    const types = new Map(festival.ticketTypes.map((t) => [t.id, { ...t }]));
    const items: { ticketTypeId: string; ticketName: string; quantity: number; pricePerTicket: number; total: number; seats: string[] }[] = [];

    for (const { ticketTypeId, quantity } of general) {
      const t = types.get(ticketTypeId);
      if (!t || t.seating) throw new ConvexError("Невідомий тип квитка");
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) throw new ConvexError("Кількість від 1 до 10");
      if (t.available < quantity) throw new ConvexError(`«${t.name}»: залишилось ${t.available}`);
      t.available -= quantity;
      items.push({ ticketTypeId, ticketName: t.name, quantity, pricePerTicket: t.price, total: t.price * quantity, seats: [] });
    }

    const bySeatType = new Map<string, string[]>();
    for (const h of held) {
      const p = parseSeatId(h.seatId)!;
      bySeatType.set(p.ticketTypeId, [...(bySeatType.get(p.ticketTypeId) ?? []), h.seatId]);
    }
    if (held.length > MAX_SEATS_PER_ORDER) throw new ConvexError("Забагато місць");
    for (const [ticketTypeId, seats] of bySeatType) {
      const t = types.get(ticketTypeId)!;
      t.available = Math.max(0, t.available - seats.length);
      items.push({ ticketTypeId, ticketName: t.name, quantity: seats.length, pricePerTicket: t.price, total: t.price * seats.length, seats: seats.sort() });
    }
    if (items.length === 0) throw new ConvexError("Оберіть квитки або місця (бронь могла завершитись)");

    const total = items.reduce((s, i) => s + i.total, 0);
    const orderId = await ctx.db.insert("orders", {
      userId, festivalId, festivalName: festival.name, festivalPoster: festival.poster, festivalDate: festival.date,
      festivalCity: festival.city, holder, items, total, status: "confirmed",
    });
    for (const h of held) await ctx.db.patch(h._id, { status: "sold", orderId });
    await ctx.db.patch(festivalId, { ticketTypes: [...types.values()] });

    for (const i of items) {
      const seats = i.seats.length ? i.seats : Array.from({ length: i.quantity }, () => undefined);
      for (const seatId of seats)
        await ctx.db.insert("tickets", {
          code: crypto.randomUUID(), orderId, userId, festivalId, ticketTypeId: i.ticketTypeId, ticketName: i.ticketName,
          seatId, holderName: holder.name, status: "valid",
        });
    }
    return orderId;
  },
});

export const mine = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const orders = await ctx.db.query("orders").withIndex("by_user", (q) => q.eq("userId", identity.subject)).order("desc").collect();
    return Promise.all(
      orders.map(async (o) => ({
        ...o,
        tickets: await ctx.db.query("tickets").withIndex("by_order", (q) => q.eq("orderId", o._id)).collect(),
      }))
    );
  },
});

export const cancel = mutation({
  args: { orderId: v.id("orders") },
  handler: async (ctx, { orderId }) => {
    const { subject: userId } = await requireUser(ctx);
    const order = await ctx.db.get(orderId);
    if (!order || order.userId !== userId) throw new ConvexError("Замовлення не знайдено");
    if (order.status === "cancelled") return;
    if (new Date(order.festivalDate).getTime() < Date.now()) throw new ConvexError("Фестиваль вже почався");

    const tickets = await ctx.db.query("tickets").withIndex("by_order", (q) => q.eq("orderId", orderId)).collect();
    if (tickets.some((t) => t.checkedInAt)) throw new ConvexError("Квиток вже використано");
    for (const t of tickets) await ctx.db.patch(t._id, { status: "cancelled" });
    for (const h of await ctx.db.query("seatHolds").withIndex("by_order", (q) => q.eq("orderId", orderId)).collect()) await ctx.db.delete(h._id);

    const festival = await ctx.db.get(order.festivalId);
    if (festival) {
      const back = new Map(order.items.map((i) => [i.ticketTypeId, i.quantity]));
      await ctx.db.patch(festival._id, {
        ticketTypes: festival.ticketTypes.map((t) => ({ ...t, available: Math.min(t.total, t.available + (back.get(t.id) ?? 0)) })),
      });
    }
    await ctx.db.patch(orderId, { status: "cancelled" });
  },
});

// ---- Organizer ----

export const checkIn = mutation({
  args: { code: v.string() },
  handler: async (ctx, { code }) => {
    await requireAdmin(ctx);
    const t = await ctx.db.query("tickets").withIndex("by_code", (q) => q.eq("code", code.trim())).unique();
    if (!t) return { ok: false as const, reason: "Квиток не знайдено" };
    const festival = await ctx.db.get(t.festivalId);
    const info = { holderName: t.holderName, ticketName: t.ticketName, seatId: t.seatId, festival: festival?.name ?? "—" };
    if (t.status === "cancelled") return { ok: false as const, reason: "Квиток скасовано", ...info };
    if (t.checkedInAt) return { ok: false as const, reason: `Вже використано ${new Date(t.checkedInAt).toLocaleString("uk-UA")}`, ...info };
    await ctx.db.patch(t._id, { checkedInAt: Date.now() });
    return { ok: true as const, ...info };
  },
});

export const stats = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    const orders = (await ctx.db.query("orders").collect()).filter((o) => o.status === "confirmed");
    const byFestival = new Map<string, { name: string; revenue: number; tickets: number }>();
    const byDay = new Map<string, number>();
    for (const o of orders) {
      const f = byFestival.get(o.festivalId) ?? { name: o.festivalName, revenue: 0, tickets: 0 };
      f.revenue += o.total;
      f.tickets += o.items.reduce((s, i) => s + i.quantity, 0);
      byFestival.set(o.festivalId, f);
      const day = new Date(o._creationTime).toISOString().slice(0, 10);
      byDay.set(day, (byDay.get(day) ?? 0) + o.total);
    }
    return {
      revenue: orders.reduce((s, o) => s + o.total, 0),
      orders: orders.length,
      tickets: [...byFestival.values()].reduce((s, f) => s + f.tickets, 0),
      byFestival: [...byFestival.values()].sort((a, b) => b.revenue - a.revenue),
      byDay: [...byDay.entries()].sort().map(([day, revenue]) => ({ day, revenue })),
    };
  },
});
