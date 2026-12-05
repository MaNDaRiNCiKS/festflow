import { ConvexError } from "convex/values";
import type { QueryCtx } from "../_generated/server";

export async function getUserId(ctx: QueryCtx): Promise<string | null> {
  return (await ctx.auth.getUserIdentity())?.subject ?? null;
}

export async function requireUser(ctx: QueryCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new ConvexError("Увійдіть в акаунт");
  return identity;
}

export async function isAdmin(ctx: QueryCtx): Promise<boolean> {
  return (await ctx.auth.getUserIdentity())?.role === "admin";
}

export async function requireAdmin(ctx: QueryCtx) {
  const identity = await requireUser(ctx);
  if (identity.role !== "admin") throw new ConvexError("Потрібні права організатора");
  return identity;
}
