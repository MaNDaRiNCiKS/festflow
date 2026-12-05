import { cn } from "@/lib/utils";

/** Perforated tear line with half-circle cut-outs, as on a paper ticket. Parent needs `overflow-hidden`. */
export function TicketNotch({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative flex h-6 items-center", className)}>
      <span className="absolute -left-3 size-6 rounded-full border bg-background" />
      <span className="mx-5 h-0 w-full border-t-2 border-dashed" />
      <span className="absolute -right-3 size-6 rounded-full border bg-background" />
    </div>
  );
}
