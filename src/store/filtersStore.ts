import { create } from "zustand";
import type { FilterState, Genre, SortOrder } from "@/types";

const DEFAULT_FILTERS: FilterState = {
  search: "",
  city: "all",
  genres: [],
  priceRange: [0, 10000],
  dateFrom: null,
  dateTo: null,
  sort: "popular",
};

interface FiltersState extends FilterState {
  setSearch: (search: string) => void;
  setCity: (city: string | "all") => void;
  toggleGenre: (genre: Genre) => void;
  setPriceRange: (range: [number, number]) => void;
  setDateFrom: (date: string | null) => void;
  setDateTo: (date: string | null) => void;
  setSort: (sort: SortOrder) => void;
  reset: () => void;
}

export const useFiltersStore = create<FiltersState>((set, get) => ({
  ...DEFAULT_FILTERS,

  setSearch: (search) => set({ search }),
  setCity: (city) => set({ city }),
  toggleGenre: (genre) => {
    const current = get().genres;
    set({
      genres: current.includes(genre)
        ? current.filter((g) => g !== genre)
        : [...current, genre],
    });
  },
  setPriceRange: (priceRange) => set({ priceRange }),
  setDateFrom: (dateFrom) => set({ dateFrom }),
  setDateTo: (dateTo) => set({ dateTo }),
  setSort: (sort) => set({ sort }),
  reset: () => set(DEFAULT_FILTERS),
}));
