import { GENRES_LIST } from "@/data/festivals";
import { cn } from "@/lib/utils";
import type { Genre } from "@/types";

/** Toggleable genre pills used as a filter. */
export function GenreChips({ selected, onToggle, className }: { selected: Genre[]; onToggle: (g: Genre) => void; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {GENRES_LIST.map(({ key, label, icon: Icon }) => {
        const active = selected.includes(key);
        return (
          <button
            type="button"
            key={key}
            aria-pressed={active}
            onClick={() => onToggle(key)}
            className={cn(
              "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              active ? "border-transparent bg-foreground text-background" : "hover:border-foreground/30 hover:bg-accent"
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
