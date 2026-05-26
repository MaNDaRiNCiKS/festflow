import { FESTIVALS } from "@/data/festivals";
import type { Festival, FilterState, Booking } from "@/types";
import { delay } from "@/lib/utils";

/**
 * Mock API layer — simulates backend calls with realistic latency.
 * Easily swappable with a real REST/GraphQL backend.
 */

const NETWORK_DELAY = 600;

export const api = {
  async getFestivals(filters?: Partial<FilterState>): Promise<Festival[]> {
    await delay(NETWORK_DELAY);

    let result = [...FESTIVALS];

    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.tagline.toLowerCase().includes(q) ||
          f.city.toLowerCase().includes(q) ||
          f.artists.some((a) => a.name.toLowerCase().includes(q))
      );
    }

    if (filters?.city && filters.city !== "all") {
      result = result.filter((f) => f.city === filters.city);
    }

    if (filters?.genres && filters.genres.length > 0) {
      result = result.filter((f) =>
        filters.genres!.some((g) => f.genres.includes(g))
      );
    }

    if (filters?.priceRange) {
      const [min, max] = filters.priceRange;
      result = result.filter(
        (f) => f.minPrice >= min && f.minPrice <= max
      );
    }

    if (filters?.dateFrom) {
      result = result.filter(
        (f) => new Date(f.date) >= new Date(filters.dateFrom!)
      );
    }

    if (filters?.dateTo) {
      result = result.filter(
        (f) => new Date(f.date) <= new Date(filters.dateTo!)
      );
    }

    switch (filters?.sort) {
      case "date-asc":
        result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case "date-desc":
        result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        break;
      case "price-asc":
        result.sort((a, b) => a.minPrice - b.minPrice);
        break;
      case "price-desc":
        result.sort((a, b) => b.minPrice - a.minPrice);
        break;
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
      default:
        result.sort((a, b) => b.attendees - a.attendees);
        break;
    }

    return result;
  },

  async getFestivalBySlug(slug: string): Promise<Festival | null> {
    await delay(NETWORK_DELAY);
    return FESTIVALS.find((f) => f.slug === slug) ?? null;
  },

  async getTrendingFestivals(): Promise<Festival[]> {
    await delay(NETWORK_DELAY);
    return FESTIVALS.filter((f) => f.trending).slice(0, 6);
  },

  async getFeaturedFestivals(): Promise<Festival[]> {
    await delay(NETWORK_DELAY);
    return FESTIVALS.filter((f) => f.featured);
  },

  async getUpcomingFestivals(): Promise<Festival[]> {
    await delay(NETWORK_DELAY);
    const now = new Date();
    return FESTIVALS
      .filter((f) => new Date(f.date) > now)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 8);
  },

  async createBooking(
    booking: Omit<Booking, "id" | "createdAt" | "status">
  ): Promise<Booking> {
    await delay(1200);

    const created: Booking = {
      ...booking,
      id: `bk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    return created;
  },
};
