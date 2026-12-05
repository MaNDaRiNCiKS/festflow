import type { Festival } from "@/types";
import { FestivalCard, FestivalCardSkeleton } from "./FestivalCard";
import { cn } from "@/lib/utils";

/** Responsive grid of festival tickets; renders skeletons while `festivals` is loading. */
export function FestivalGrid({ festivals, skeletons = 6, className }: { festivals: Festival[] | undefined; skeletons?: number; className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 sm:gap-5 xl:grid-cols-3", className)}>
      {festivals
        ? festivals.map((f) => <FestivalCard key={f.id} festival={f} />)
        : Array.from({ length: skeletons }, (_, i) => <FestivalCardSkeleton key={i} />)}
    </div>
  );
}
