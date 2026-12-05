import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { requireUser } from "./lib/auth";

/** Name, email and avatar live in Clerk; extra profile fields and the role come from here. */
export const me = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;
    const profile = await ctx.db.query("profiles").withIndex("by_user", (q) => q.eq("userId", identity.subject)).unique();
    return { isAdmin: identity.role === "admin", phone: profile?.phone ?? "", city: profile?.city ?? "", bio: profile?.bio ?? "" };
  },
});

export const updateProfile = mutation({
  args: { phone: v.optional(v.string()), city: v.optional(v.string()), bio: v.optional(v.string()) },
  handler: async (ctx, patch) => {
    const { subject: userId } = await requireUser(ctx);
    const existing = await ctx.db.query("profiles").withIndex("by_user", (q) => q.eq("userId", userId)).unique();
    if (existing) await ctx.db.patch(existing._id, patch);
    else await ctx.db.insert("profiles", { userId, ...patch });
  },
});
