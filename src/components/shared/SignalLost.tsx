import { cn } from "@/lib/utils";

// Peak height of each bar (% of the box) and a small phase offset so they don't move in lockstep.
const BARS = [
  [45, 0], [70, 0.12], [55, 0.3], [90, 0.05], [100, 0.22], [80, 0.4], [95, 0.15], [60, 0.33], [75, 0.08], [50, 0.27], [35, 0.18],
] as const;

/**
 * The FestFlow equalizer losing its signal: bars play, collapse into a flatline, then come back.
 * Decorative only; with reduced motion it settles into a still equalizer.
 */
export function SignalLost({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative mx-auto flex h-32 w-64 max-w-full items-end justify-center gap-2 sm:h-40 sm:w-80", className)}>
      {BARS.map(([peak, phase], i) => (
        <span key={i} className="flex h-full flex-1 items-end">
          <span
            className="block w-full origin-bottom animate-eq-drop rounded-full bg-primary"
            style={{ height: `${peak}%`, animationDelay: `-${phase}s` }}
          />
        </span>
      ))}
      {/* Flatline that flickers in while the sound is gone. */}
      <span className="absolute inset-x-0 bottom-1 h-1 origin-center animate-flatline rounded-full bg-hot shadow-[0_0_12px_hsl(var(--hot)/0.6)]" />
    </div>
  );
}
