import { ConvexError, v } from "convex/values";
import { internalMutation, mutation, query } from "./_generated/server";
import type { Doc } from "./_generated/dataModel";
import { FESTIVALS, fest } from "./data/festivals";
import { requireAdmin } from "./lib/auth";

// The app keeps using `festival.id`, so expose the Convex _id under that name.
const withId = (f: Doc<"festivals">) => ({ ...f, id: f._id });

export const list = query({
  args: {},
  handler: async (ctx) => (await ctx.db.query("festivals").collect()).map(withId),
});

export const bySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    const f = await ctx.db.query("festivals").withIndex("by_slug", (q) => q.eq("slug", slug)).unique();
    return f ? withId(f) : null;
  },
});

/** npx convex run festivals:seed — inserts the demo festivals into an empty database. */
export const seed = internalMutation({
  args: { reset: v.optional(v.boolean()) },
  handler: async (ctx, { reset }) => {
    // reset: dev only — wipes festivals (orders keep their snapshot).
    if (reset) for (const f of await ctx.db.query("festivals").collect()) await ctx.db.delete(f._id);
    if (await ctx.db.query("festivals").first()) return "already seeded";
    for (const f of FESTIVALS) await ctx.db.insert("festivals", f);
    return `seeded ${FESTIVALS.length}`;
  },
});

const genre = v.union(
  ...(["rock", "electronic", "pop", "jazz", "indie", "folk", "hip-hop", "classical", "techno", "metal"] as const).map((g) => v.literal(g))
);

export const create = mutation({
  args: {
    slug: v.string(), name: v.string(), tagline: v.string(), description: v.string(), city: v.string(), venue: v.string(),
    country: v.string(), date: v.string(), endDate: v.string(), genres: v.array(genre),
    prices: v.array(v.number()), headliners: v.array(v.string()), main: v.array(v.string()), organizer: v.string(), photo: v.number(),
  },
  handler: async (ctx, a) => {
    await requireAdmin(ctx);
    if (!/^[a-z0-9-]+$/.test(a.slug)) throw new ConvexError("Slug: лише латиниця, цифри та дефіс");
    if (await ctx.db.query("festivals").withIndex("by_slug", (q) => q.eq("slug", a.slug)).unique()) throw new ConvexError("Такий slug вже існує");
    if (a.prices.length !== 4 || a.prices.some((p) => !(p > 0))) throw new ConvexError("Вкажіть 4 додатні ціни");
    if (a.endDate < a.date) throw new ConvexError("Дата завершення раніше за початок");
    const doc = fest({
      ...a, prices: a.prices as [number, number, number, number], support: [],
      rating: 0, attendees: 0, capacity: 10000,
    });
    // A new festival starts with nothing sold.
    doc.ticketTypes = doc.ticketTypes.map((t) => ({ ...t, available: t.total }));
    doc.reviews = [];
    return await ctx.db.insert("festivals", doc);
  },
});

export const update = mutation({
  args: {
    id: v.id("festivals"),
    patch: v.object({
      name: v.optional(v.string()), tagline: v.optional(v.string()), description: v.optional(v.string()),
      date: v.optional(v.string()), endDate: v.optional(v.string()), city: v.optional(v.string()), venue: v.optional(v.string()),
      poster: v.optional(v.string()), trending: v.optional(v.boolean()), featured: v.optional(v.boolean()),
    }),
  },
  handler: async (ctx, { id, patch }) => {
    await requireAdmin(ctx);
    await ctx.db.patch(id, patch);
  },
});

export const remove = mutation({
  args: { id: v.id("festivals") },
  handler: async (ctx, { id }) => {
    await requireAdmin(ctx);
    const orders = await ctx.db.query("orders").withIndex("by_festival", (q) => q.eq("festivalId", id)).collect();
    if (orders.some((o) => o.status === "confirmed")) throw new ConvexError("Є продані квитки — спочатку скасуйте замовлення");
    await ctx.db.delete(id);
  },
});
