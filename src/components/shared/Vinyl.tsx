import { cn } from "@/lib/utils";

/** Spinning vinyl record, sized by font-size (1em) so it can stand in for a glyph like the "0" in 404. */
export function Vinyl({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-block size-[0.82em] shrink-0 animate-[spin_2.4s_linear_infinite] rounded-full bg-neutral-950 shadow-[0_0.08em_0.3em_rgb(0_0_0/0.35)] ring-1 ring-white/10",
        // Grooves.
        // Real vinyl is black in both themes; the faint ring separates it from a dark page.
        "bg-[repeating-radial-gradient(circle_at_center,rgb(255_255_255/0.09)_0_1px,transparent_1px_5px)]",
        className
      )}
    >
      {/* Light glint so the rotation reads clearly. */}
      <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_20deg,transparent_0deg,rgb(255_255_255/0.16)_25deg,transparent_60deg,transparent_180deg,rgb(255_255_255/0.1)_205deg,transparent_240deg)]" />
      {/* Label with a stripe so it visibly turns, and the spindle hole. */}
      <span className="absolute inset-[33%] overflow-hidden rounded-full bg-primary">
        <span className="absolute inset-x-0 top-[22%] h-[14%] bg-primary-foreground/25" />
        <span className="absolute left-1/2 top-1/2 size-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-950" />
      </span>
    </span>
  );
}
