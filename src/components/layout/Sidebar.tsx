import { Link, useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { UserMenu } from "./UserMenu";
import { NAV, type NavItem } from "./nav";
import { useAppAuth } from "@/lib/auth";
import { useFavorites } from "@/hooks/useFavorites";
import { cn } from "@/lib/utils";

/** Desktop app shell navigation (lg+). Phones use MobileHeader + MobileTabBar. */
export function Sidebar({ onSearch }: { onSearch: () => void }) {
  const { pathname, search } = useLocation();
  const tab = new URLSearchParams(search).get("tab");
  const { isAdmin } = useAppAuth();
  const favCount = useFavorites().ids.length;

  const items: (NavItem & { count?: number })[] = [
    NAV.home,
    NAV.catalog,
    { ...NAV.favorites, count: favCount },
    NAV.tickets,
    NAV.profile,
    ...(isAdmin ? [NAV.admin] : []),
  ];

  return (
    <aside className="sticky top-0 hidden h-dvh flex-col gap-6 border-r bg-card/50 px-4 py-6 lg:flex">
      <Logo className="px-2" />

      <button
        type="button"
        onClick={onSearch}
        className="flex h-11 items-center gap-2.5 rounded-full border border-input bg-background px-4 text-sm text-muted-foreground outline-none transition-colors hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Search className="size-4 shrink-0" />
        Пошук подій
      </button>

      <nav aria-label="Головне меню">
        <ul className="space-y-1">
          {items.map(({ to, label, Icon, isActive, count }) => {
            const active = isActive(pathname, tab);
            return (
              <li key={to}>
                <Link
                  to={to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-11 items-center gap-3 rounded-full px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  <Icon className="size-[1.125rem] shrink-0" />
                  {label}
                  {!!count && (
                    <span className={cn("ml-auto rounded-full px-2 py-0.5 text-xs tabular-nums", active ? "bg-background/20" : "bg-primary text-primary-foreground")}>
                      {count}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-3">
        <div className="flex items-center justify-between rounded-full bg-muted py-1 pl-4 pr-1 text-sm text-muted-foreground">
          Тема
          <ThemeToggle side="top" />
        </div>
        <UserMenu />
      </div>
    </aside>
  );
}
