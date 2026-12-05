import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireUser } from "./lib/auth";

export const picks = query({
  args: { festivalId: v.id("festivals") },
  handler: async (ctx, { festivalId }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const rows = await ctx.db
      .query("schedulePicks")
      .withIndex("by_user_festival", (q) => q.eq("userId", identity.subject).eq("festivalId", festivalId))
      .collect();
    return rows.map((r) => r.artistId);
  },
});

export const toggle = mutation({
  args: { festivalId: v.id("festivals"), artistId: v.string() },
  handler: async (ctx, { festivalId, artistId }) => {
    const { subject: userId } = await requireUser(ctx);
    const row = await ctx.db
      .query("schedulePicks")
      .withIndex("by_user_festival", (q) => q.eq("userId", userId).eq("festivalId", festivalId).eq("artistId", artistId))
      .unique();
    if (row) await ctx.db.delete(row._id);
    else await ctx.db.insert("schedulePicks", { userId, festivalId, artistId });
  },
});
