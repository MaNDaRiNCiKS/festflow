import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import type { Festival, FilterState } from "@/types";

/** All festivals, live from Convex (undefined while loading). */
export function useFestivals(): Festival[] | undefined {
  return useQuery(api.festivals.list);
}

export function filterFestivals(all: Festival[], filters: Partial<FilterState>): Festival[] {
  let result = [...all];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.tagline.toLowerCase().includes(q) ||
        f.city.toLowerCase().includes(q) ||
        f.country.toLowerCase().includes(q) ||
        f.artists.some((a) => a.name.toLowerCase().includes(q))
    );
  }
  if (filters.city && filters.city !== "all") result = result.filter((f) => f.city === filters.city);
  if (filters.genres?.length) result = result.filter((f) => filters.genres!.some((g) => f.genres.includes(g)));
  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    result = result.filter((f) => f.minPrice >= min && f.minPrice <= max);
  }
  if (filters.dateFrom) result = result.filter((f) => f.date >= filters.dateFrom!);
  if (filters.dateTo) result = result.filter((f) => f.date <= filters.dateTo!);

  const byDate = (a: Festival, b: Festival) => a.date.localeCompare(b.date);
  switch (filters.sort) {
    case "date-asc": result.sort(byDate); break;
    case "date-desc": result.sort((a, b) => byDate(b, a)); break;
    case "price-asc": result.sort((a, b) => a.minPrice - b.minPrice); break;
    case "price-desc": result.sort((a, b) => b.minPrice - a.minPrice); break;
    case "rating-desc": result.sort((a, b) => b.rating - a.rating); break;
    default: result.sort((a, b) => b.attendees - a.attendees);
  }
  return result;
}

export const upcoming = (all: Festival[]) => {
  const today = new Date().toISOString().slice(0, 10);
  return all.filter((f) => f.endDate >= today).sort((a, b) => a.date.localeCompare(b.date));
};
