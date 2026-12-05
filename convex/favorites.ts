import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireUser } from "./lib/auth";

export const ids = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const rows = await ctx.db.query("favorites").withIndex("by_user", (q) => q.eq("userId", identity.subject)).collect();
    return rows.map((r) => r.festivalId as string);
  },
});

export const toggle = mutation({
  args: { festivalId: v.id("festivals") },
  handler: async (ctx, { festivalId }) => {
    const { subject: userId } = await requireUser(ctx);
    const row = await ctx.db
      .query("favorites")
      .withIndex("by_user", (q) => q.eq("userId", userId).eq("festivalId", festivalId))
      .unique();
    if (row) await ctx.db.delete(row._id);
    else await ctx.db.insert("favorites", { userId, festivalId });
    return !row;
  },
});
