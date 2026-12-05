import { ConvexError, v } from "convex/values";
import { internalMutation, mutation, query } from "./_generated/server";
import { internal } from "./_generated/api";
import type { Doc, Id } from "./_generated/dataModel";
import type { MutationCtx } from "./_generated/server";
import { getUserId, requireUser } from "./lib/auth";
import { HOLD_MINUTES, MAX_SEATS_PER_ORDER, isValidSeat } from "./shared/venue";

const isActive = (h: Doc<"seatHolds">, now: number) => h.status === "sold" || h.expiresAt > now;

/** Live seat map: every seat that is sold or held right now. */
export const taken = query({
  args: { festivalId: v.id("festivals") },
  handler: async (ctx, { festivalId }) => {
    const userId = await getUserId(ctx);
    const now = Date.now();
    const rows = await ctx.db
      .query("seatHolds")
      .withIndex("by_festival_seat", (q) => q.eq("festivalId", festivalId))
      .collect();
    return rows
      .filter((h) => isActive(h, now))
      .map((h) => ({ seatId: h.seatId, status: h.status, mine: h.userId === userId && h.status === "held", expiresAt: h.expiresAt }));
  },
});

async function activeHold(ctx: MutationCtx, festivalId: Id<"festivals">, seatId: string) {
  const now = Date.now();
  const rows = await ctx.db
    .query("seatHolds")
    .withIndex("by_festival_seat", (q) => q.eq("festivalId", festivalId).eq("seatId", seatId))
    .collect();
  return rows.find((h) => isActive(h, now)) ?? null;
}

/** Hold one seat for HOLD_MINUTES. Convex mutations are serializable, so two buyers can't hold the same seat. */
export const hold = mutation({
  args: { festivalId: v.id("festivals"), seatId: v.string() },
  handler: async (ctx, { festivalId, seatId }) => {
    const { subject: userId } = await requireUser(ctx);
    const festival = await ctx.db.get(festivalId);
    if (!festival) throw new ConvexError("Фестиваль не знайдено");
    if (!isValidSeat(festival.ticketTypes, seatId)) throw new ConvexError("Такого місця немає");

    const existing = await activeHold(ctx, festivalId, seatId);
    if (existing && existing.userId !== userId) throw new ConvexError("Це місце вже зайняте");
    if (existing?.status === "sold") throw new ConvexError("Це місце вже куплене");

    const mine = (
      await ctx.db
        .query("seatHolds")
        .withIndex("by_user_festival", (q) => q.eq("userId", userId).eq("festivalId", festivalId))
        .collect()
    ).filter((h) => h.status === "held" && h.expiresAt > Date.now());
    if (!existing && mine.length >= MAX_SEATS_PER_ORDER) throw new ConvexError(`Не більше ${MAX_SEATS_PER_ORDER} місць за раз`);

    // All of the user's held seats share one timer, restarted on every pick.
    const expiresAt = Date.now() + HOLD_MINUTES * 60_000;
    for (const h of mine) await ctx.db.patch(h._id, { expiresAt });
    const id = existing?._id ?? (await ctx.db.insert("seatHolds", { festivalId, seatId, userId, status: "held", expiresAt }));
    if (existing) await ctx.db.patch(id, { expiresAt });
    await ctx.scheduler.runAt(expiresAt, internal.seats.expire, { festivalId, userId });
    return { expiresAt };
  },
});

export const release = mutation({
  args: { festivalId: v.id("festivals"), seatId: v.optional(v.string()) },
  handler: async (ctx, { festivalId, seatId }) => {
    const { subject: userId } = await requireUser(ctx);
    const rows = await ctx.db
      .query("seatHolds")
      .withIndex("by_user_festival", (q) => q.eq("userId", userId).eq("festivalId", festivalId))
      .collect();
    for (const h of rows) if (h.status === "held" && (!seatId || h.seatId === seatId)) await ctx.db.delete(h._id);
  },
});

/** Scheduled cleanup; harmless if the timer was extended in the meantime. */
export const expire = internalMutation({
  args: { festivalId: v.id("festivals"), userId: v.string() },
  handler: async (ctx, { festivalId, userId }) => {
    const rows = await ctx.db
      .query("seatHolds")
      .withIndex("by_user_festival", (q) => q.eq("userId", userId).eq("festivalId", festivalId))
      .collect();
    const now = Date.now();
    for (const h of rows) if (h.status === "held" && h.expiresAt <= now) await ctx.db.delete(h._id);
  },
});
