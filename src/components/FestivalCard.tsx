import { Link } from "react-router-dom";
import { Calendar, MapPin, Star, Heart, Flame, Ticket } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn, formatCurrency, formatDateShort, getDaysUntil } from "@/lib/utils";
import { useUserStore } from "@/store/userStore";
import type { Festival } from "@/types";
import { toast } from "sonner";

interface FestivalCardProps {
  festival: Festival;
  variant?: "default" | "large";
  className?: string;
  delay?: number;
}

export function FestivalCard({
  festival,
  variant = "default",
  className,
  delay = 0,
}: FestivalCardProps) {
  const { toggleFavorite, isFavorite } = useUserStore();
  const fav = isFavorite(festival.id);
  const daysUntil = getDaysUntil(festival.date);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(festival.id);
    toast.success(
      fav ? "Видалено з обраного" : "Додано до обраного",
      { description: festival.name }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn("group", className)}
    >
      <Link
        to={`/festival/${festival.slug}`}
        className={cn(
          "relative block overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-1",
          variant === "large" ? "h-full" : ""
        )}
      >
        {/* Poster */}
        <div
          className={cn(
            "relative overflow-hidden",
            variant === "large" ? "aspect-[16/10]" : "aspect-[4/5]"
          )}
        >
          <img
            src={festival.poster}
            alt={festival.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex justify-between items-start gap-2">
            <div className="flex flex-wrap gap-1.5">
              {festival.trending && (
                <Badge className="bg-brand-500/90 backdrop-blur-md border-0 shadow-lg gap-1">
                  <Flame className="h-3 w-3" />
                  Trending
                </Badge>
              )}
              {daysUntil > 0 && daysUntil <= 30 && (
                <Badge className="bg-black/60 backdrop-blur-md border-white/20 text-white">
                  Через {daysUntil} {daysUntil === 1 ? "день" : daysUntil < 5 ? "дні" : "днів"}
                </Badge>
              )}
            </div>
            <button
              onClick={handleFavorite}
              className={cn(
                "h-9 w-9 inline-flex items-center justify-center rounded-full backdrop-blur-md transition-all hover:scale-110",
                fav
                  ? "bg-brand-500 text-white"
                  : "bg-black/40 text-white hover:bg-black/60"
              )}
              aria-label="Додати до обраного"
            >
              <Heart className={cn("h-4 w-4", fav && "fill-current")} />
            </button>
          </div>

          {/* Bottom content overlay */}
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
            <div className="flex items-center gap-2 mb-2 text-xs">
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 backdrop-blur-md border border-white/20">
                <Calendar className="h-3 w-3" />
                {formatDateShort(festival.date)}
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 backdrop-blur-md border border-white/20">
                <MapPin className="h-3 w-3" />
                {festival.city}
              </div>
            </div>
            <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight leading-tight line-clamp-2">
              {festival.name}
            </h3>
            {variant === "large" && (
              <p className="mt-1 text-sm text-white/80 line-clamp-2">
                {festival.tagline}
              </p>
            )}
          </div>
        </div>

        {/* Info row */}
        <div className="p-4 sm:p-5 bg-card">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-brand-500 text-brand-500" />
              <span className="font-semibold text-sm">
                {festival.rating}
              </span>
              <span className="text-xs text-muted-foreground">
                ({festival.reviewsCount.toLocaleString("uk-UA")})
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Ticket className="h-3.5 w-3.5" />
              від{" "}
              <span className="text-foreground font-semibold">
                {formatCurrency(festival.minPrice)}
              </span>
            </div>
          </div>

          {variant === "large" && (
            <div className="mt-3 pt-3 border-t border-border flex flex-wrap gap-1.5">
              {festival.genres.slice(0, 3).map((g) => (
                <span
                  key={g}
                  className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded bg-accent text-accent-foreground"
                >
                  {g}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

export function FestivalCardSkeleton({ variant = "default" }: { variant?: "default" | "large" }) {
  return (
    <div className="rounded-2xl border border-border overflow-hidden bg-card">
      <div
        className={cn(
          "relative bg-muted animate-pulse",
          variant === "large" ? "aspect-[16/10]" : "aspect-[4/5]"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_1.5s_infinite]" />
      </div>
      <div className="p-4 space-y-2">
        <div className="h-3 w-2/3 rounded bg-muted animate-pulse" />
        <div className="h-3 w-1/3 rounded bg-muted animate-pulse" />
      </div>
    </div>
  );
}
