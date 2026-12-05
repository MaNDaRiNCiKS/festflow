import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const ticketTypeV = v.object({
  id: v.string(),
  zone: v.union(v.literal("general"), v.literal("fan"), v.literal("vip"), v.literal("lounge")),
  name: v.string(),
  description: v.string(),
  price: v.number(),
  available: v.number(),
  total: v.number(),
  perks: v.array(v.string()),
  seating: v.optional(v.object({ rows: v.number(), perRow: v.number() })),
});

export const festivalFields = {
  slug: v.string(),
  name: v.string(),
  tagline: v.string(),
  description: v.string(),
  longDescription: v.string(),
  poster: v.string(),
  banner: v.string(),
  gallery: v.array(v.string()),
  date: v.string(),
  endDate: v.string(),
  city: v.string(),
  venue: v.string(),
  country: v.string(),
  genres: v.array(v.string()),
  minPrice: v.number(),
  maxPrice: v.number(),
  currency: v.string(),
  rating: v.number(),
  reviewsCount: v.number(),
  attendees: v.number(),
  capacity: v.number(),
  trending: v.boolean(),
  featured: v.boolean(),
  artists: v.array(
    v.object({
      id: v.string(),
      name: v.string(),
      role: v.union(v.literal("headliner"), v.literal("main"), v.literal("support")),
      image: v.optional(v.string()),
      day: v.optional(v.number()),
      stage: v.optional(v.string()),
      start: v.optional(v.string()),
      end: v.optional(v.string()),
    })
  ),
  ticketTypes: v.array(ticketTypeV),
  reviews: v.array(
    v.object({ id: v.string(), user: v.string(), avatar: v.optional(v.string()), rating: v.number(), date: v.string(), text: v.string() })
  ),
  faqs: v.array(v.object({ question: v.string(), answer: v.string() })),
  organizer: v.string(),
  ageRestriction: v.optional(v.string()),
};

export default defineSchema({
  festivals: defineTable(festivalFields).index("by_slug", ["slug"]),

  // One row per seat that is held (temporary) or sold.
  seatHolds: defineTable({
    festivalId: v.id("festivals"),
    seatId: v.string(),
    userId: v.string(),
    status: v.union(v.literal("held"), v.literal("sold")),
    expiresAt: v.number(),
    orderId: v.optional(v.id("orders")),
  })
    .index("by_festival_seat", ["festivalId", "seatId"])
    .index("by_user_festival", ["userId", "festivalId"])
    .index("by_order", ["orderId"]),

  orders: defineTable({
    userId: v.string(),
    festivalId: v.id("festivals"),
    festivalName: v.string(),
    festivalPoster: v.string(),
    festivalDate: v.string(),
    festivalCity: v.string(),
    holder: v.object({ name: v.string(), email: v.string(), phone: v.string() }),
    items: v.array(
      v.object({ ticketTypeId: v.string(), ticketName: v.string(), quantity: v.number(), pricePerTicket: v.number(), total: v.number(), seats: v.array(v.string()) })
    ),
    total: v.number(),
    status: v.union(v.literal("confirmed"), v.literal("cancelled")),
  })
    .index("by_user", ["userId"])
    .index("by_festival", ["festivalId"]),

  tickets: defineTable({
    code: v.string(),
    orderId: v.id("orders"),
    userId: v.string(),
    festivalId: v.id("festivals"),
    ticketTypeId: v.string(),
    ticketName: v.string(),
    seatId: v.optional(v.string()),
    holderName: v.string(),
    status: v.union(v.literal("valid"), v.literal("cancelled")),
    checkedInAt: v.optional(v.number()),
  })
    .index("by_code", ["code"])
    .index("by_order", ["orderId"]),

  profiles: defineTable({
    userId: v.string(),
    phone: v.optional(v.string()),
    city: v.optional(v.string()),
    bio: v.optional(v.string()),
  }).index("by_user", ["userId"]),

  favorites: defineTable({ userId: v.string(), festivalId: v.id("festivals") }).index("by_user", ["userId", "festivalId"]),

  schedulePicks: defineTable({ userId: v.string(), festivalId: v.id("festivals"), artistId: v.string() }).index("by_user_festival", [
    "userId",
    "festivalId",
    "artistId",
  ]),
});
