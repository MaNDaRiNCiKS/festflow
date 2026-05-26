import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, Booking } from "@/types";

interface UserState {
  user: User;
  favorites: string[];
  bookings: Booking[];

  updateUser: (data: Partial<User>) => void;
  toggleFavorite: (festivalId: string) => void;
  isFavorite: (festivalId: string) => boolean;
  addBooking: (booking: Booking) => void;
  cancelBooking: (bookingId: string) => void;
}

const DEFAULT_USER: User = {
  id: "u-1",
  name: "Юліан Гудан",
  email: "user@example.com",
  phone: "+380 99 99 9991",
  city: "Чернівці",
  joinedAt: "2024-03-15",
  bio: "Меломан, відвідав більше 30 фестивалів. Люблю інді та електроніку.",
  avatar:
    "https://img.magnific.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg?semt=ais_hybrid&w=740&q=80",
};

const SAMPLE_BOOKINGS: Booking[] = [
  {
    id: "bk-sample-1",
    festivalId: "f-1",
    festivalName: "Atlas Weekend",
    festivalPoster:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
    festivalDate: "2026-07-08",
    festivalCity: "Київ",
    items: [
      {
        ticketTypeId: "t2",
        ticketName: "Full Pass",
        quantity: 2,
        pricePerTicket: 4200,
        total: 8400,
      },
    ],
    total: 8400,
    status: "confirmed",
    createdAt: "2026-02-10T14:30:00Z",
  },
  {
    id: "bk-sample-2",
    festivalId: "f-4",
    festivalName: "Leopolis Jazz Fest",
    festivalPoster:
      "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80",
    festivalDate: "2026-06-26",
    festivalCity: "Львів",
    items: [
      {
        ticketTypeId: "t31",
        ticketName: "Standard",
        quantity: 1,
        pricePerTicket: 800,
        total: 800,
      },
    ],
    total: 800,
    status: "confirmed",
    createdAt: "2026-01-22T10:15:00Z",
  },
];

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: DEFAULT_USER,
      favorites: ["f-1", "f-3", "f-4"],
      bookings: SAMPLE_BOOKINGS,

      updateUser: (data) =>
        set((state) => ({ user: { ...state.user, ...data } })),

      toggleFavorite: (festivalId) => {
        const current = get().favorites;
        const isFav = current.includes(festivalId);
        set({
          favorites: isFav
            ? current.filter((id) => id !== festivalId)
            : [...current, festivalId],
        });
      },

      isFavorite: (festivalId) => get().favorites.includes(festivalId),

      addBooking: (booking) =>
        set((state) => ({ bookings: [booking, ...state.bookings] })),

      cancelBooking: (bookingId) =>
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === bookingId ? { ...b, status: "cancelled" as const } : b
          ),
        })),
    }),
    {
      name: "festflow-user",
    }
  )
);
