import type { FunctionReturnType } from "convex/server";
import type { api } from "@convex/_generated/api";

export type Genre = "rock" | "electronic" | "pop" | "jazz" | "indie" | "folk" | "hip-hop" | "classical" | "techno" | "metal";

// Shapes come straight from the Convex backend so front and back can't drift apart.
export type Festival = FunctionReturnType<typeof api.festivals.list>[number];
export type Artist = Festival["artists"][number];
export type TicketType = Festival["ticketTypes"][number];
export type Order = FunctionReturnType<typeof api.orders.mine>[number];

export type SortOrder = "date-asc" | "date-desc" | "price-asc" | "price-desc" | "rating-desc" | "popular";

export interface FilterState {
  search: string;
  city: string | "all";
  genres: Genre[];
  priceRange: [number, number];
  dateFrom: string | null;
  dateTo: string | null;
  sort: SortOrder;
}
