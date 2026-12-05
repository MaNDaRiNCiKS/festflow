import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="FestFlow — на головну"
      className={cn("inline-flex shrink-0 select-none items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
    >
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M4 14v-4M8 18V6M12 15V9M16 20V4M20 13v-2" />
        </svg>
      </span>
      <span className="font-display text-lg font-bold tracking-tight">FestFlow</span>
    </Link>
  );
}
