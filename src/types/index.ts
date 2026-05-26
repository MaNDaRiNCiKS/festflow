export type Genre =
  | "rock"
  | "electronic"
  | "pop"
  | "jazz"
  | "indie"
  | "folk"
  | "hip-hop"
  | "classical"
  | "techno"
  | "metal";

export interface Artist {
  id: string;
  name: string;
  role: "headliner" | "main" | "support";
  image?: string;
}

export interface TicketType {
  id: string;
  name: string;
  description: string;
  price: number;
  available: number;
  total: number;
  perks: string[];
}

export interface FestivalReview {
  id: string;
  user: string;
  avatar?: string;
  rating: number;
  date: string;
  text: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Festival {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  poster: string;
  banner: string;
  gallery: string[];
  date: string;
  endDate: string;
  city: string;
  venue: string;
  country: string;
  genres: Genre[];
  minPrice: number;
  maxPrice: number;
  currency: string;
  rating: number;
  reviewsCount: number;
  attendees: number;
  capacity: number;
  trending: boolean;
  featured: boolean;
  artists: Artist[];
  ticketTypes: TicketType[];
  reviews: FestivalReview[];
  faqs: FAQItem[];
  organizer: string;
  ageRestriction?: string;
}

export interface BookingItem {
  ticketTypeId: string;
  ticketName: string;
  quantity: number;
  pricePerTicket: number;
  total: number;
}

export interface Booking {
  id: string;
  festivalId: string;
  festivalName: string;
  festivalPoster: string;
  festivalDate: string;
  festivalCity: string;
  items: BookingItem[];
  total: number;
  status: "confirmed" | "pending" | "cancelled";
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  city?: string;
  joinedAt: string;
  bio?: string;
}

export type Theme = "light" | "dark";
export type SortOrder =
  | "date-asc"
  | "date-desc"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "popular";

export interface FilterState {
  search: string;
  city: string | "all";
  genres: Genre[];
  priceRange: [number, number];
  dateFrom: string | null;
  dateTo: string | null;
  sort: SortOrder;
}
