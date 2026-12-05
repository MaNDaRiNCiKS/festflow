import { Link, useLocation } from "react-router-dom";
import { NAV } from "./nav";
import { useFavorites } from "@/hooks/useFavorites";
import { cn } from "@/lib/utils";

/** Floating thumb-reachable navigation for phones and tablets. */
export function MobileTabBar() {
  const { pathname, search } = useLocation();
  const tab = new URLSearchParams(search).get("tab");
  const favCount = useFavorites().ids.length;
  const items = [NAV.home, NAV.catalog, { ...NAV.favorites, count: favCount }, NAV.profile];

  return (
    <nav
      aria-label="Навігація"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-full border bg-card/95 p-1.5 shadow-2xl shadow-black/20 backdrop-blur-md lg:hidden"
    >
      <ul className="grid grid-cols-4">
        {items.map(({ to, label, Icon, isActive, ...rest }) => {
          const active = isActive(pathname, tab);
          const count = "count" in rest ? rest.count : 0;
          return (
            <li key={to}>
              <Link
                to={to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-14 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "bg-foreground text-background" : "text-muted-foreground"
                )}
              >
                <span className="relative">
                  <Icon className="size-5" />
                  {!!count && (
                    <span className="absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground">
                      {count}
                    </span>
                  )}
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
