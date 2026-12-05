import { Compass, Heart, Home, LayoutDashboard, Ticket, User, type LucideIcon } from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  Icon: LucideIcon;
  /** Matches the current location; profile tabs share one path, so the query matters. */
  isActive: (pathname: string, tab: string | null) => boolean;
}

const profileTab = (t: string) => (p: string, tab: string | null) => p === "/profile" && tab === t;

export const NAV = {
  home: { to: "/", label: "Головна", Icon: Home, isActive: (p) => p === "/" },
  catalog: { to: "/catalog", label: "Каталог", Icon: Compass, isActive: (p) => p.startsWith("/catalog") || p.startsWith("/festival") },
  favorites: { to: "/profile?tab=favorites", label: "Обране", Icon: Heart, isActive: profileTab("favorites") },
  tickets: { to: "/profile?tab=bookings", label: "Мої квитки", Icon: Ticket, isActive: profileTab("bookings") },
  profile: {
    to: "/profile",
    label: "Профіль",
    Icon: User,
    isActive: (p, tab) => p === "/profile" && tab !== "favorites" && tab !== "bookings",
  },
  admin: { to: "/admin", label: "Адмінка", Icon: LayoutDashboard, isActive: (p) => p.startsWith("/admin") },
} satisfies Record<string, NavItem>;
