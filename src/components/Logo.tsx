import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn(
        "flex items-center gap-2 group select-none",
        className
      )}
    >
      <div className="relative">
        <div className="absolute inset-0 bg-brand-500/40 blur-xl group-hover:bg-brand-500/60 transition-all" />
        <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/25">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5 text-white"
            aria-hidden="true"
          >
            <path
              d="M4 6L20 6M4 12L14 12M4 18L20 18"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="20" cy="12" r="2" fill="currentColor" />
          </svg>
        </div>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight">
            Fest<span className="text-brand-500">Flow</span>
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            Live events
          </span>
        </div>
      )}
    </Link>
  );
}
