import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { TicketNotch } from "./TicketNotch";
import { cn, formatCurrency, getDaysUntil, plural } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";
import type { Festival } from "@/types";

/** Festival as a ticket: poster, perforation, stub with date and price. */
export function FestivalCard({ festival, className }: { festival: Festival; className?: string }) {
  const { toggle, isFavorite } = useFavorites();
  const fav = isFavorite(festival.id);
  const daysUntil = getDaysUntil(festival.date);
  const date = new Date(festival.date);

  return (
    <article className={cn("group relative min-w-0", className)}>
      <Link
        to={`/festival/${festival.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-3xl border bg-card outline-none transition-colors hover:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img src={festival.poster} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
          <div className="absolute left-3 top-3 flex max-w-[calc(100%-4rem)] flex-wrap gap-1.5">
            {festival.trending && <Badge variant="hot">Хіт</Badge>}
            {daysUntil > 0 && daysUntil <= 30 && <Badge variant="overlay">через {plural(daysUntil, "день", "дні", "днів")}</Badge>}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-1.5 p-4 pb-3">
          <p className="eyebrow truncate">
            {festival.city}, {festival.country}
          </p>
          <h3 className="line-clamp-2 text-lg font-bold leading-snug">{festival.name}</h3>
          <p className="mt-auto flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="size-3.5 fill-current text-warning" aria-hidden="true" />
            <span className="font-medium text-foreground">{festival.rating}</span>
            <span>· {festival.reviewsCount.toLocaleString("uk-UA")} відгуків</span>
          </p>
        </div>

        <TicketNotch />

        <div className="flex items-center justify-between gap-3 p-4 pt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-bold leading-none">{date.getDate()}</span>
            <span className="text-sm text-muted-foreground">{date.toLocaleString("uk-UA", { month: "short" })}</span>
          </div>
          <div className="whitespace-nowrap text-right text-sm">
            <span className="text-muted-foreground">від </span>
            <span className="font-semibold">{formatCurrency(festival.minPrice)}</span>
          </div>
        </div>
      </Link>

      {/* Sibling of the link, not inside it: a button inside <a> is invalid HTML. */}
      <button
        type="button"
        onClick={() => void toggle(festival)}
        aria-pressed={fav}
        aria-label={fav ? `Прибрати ${festival.name} з обраного` : `Додати ${festival.name} до обраного`}
        className={cn(
          "absolute right-3 top-3 grid size-10 place-items-center rounded-full outline-none backdrop-blur-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring",
          fav ? "bg-hot text-hot-foreground" : "bg-black/50 text-white hover:bg-black/70"
        )}
      >
        <Heart className={cn("size-[1.125rem]", fav && "fill-current")} />
      </button>
    </article>
  );
}

export function FestivalCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border bg-card" aria-hidden="true">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <div className="border-t border-dashed p-4">
        <Skeleton className="h-6 w-full" />
      </div>
    </div>
  );
}
