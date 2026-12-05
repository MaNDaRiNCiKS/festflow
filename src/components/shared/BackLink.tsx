import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * "Back" that behaves like the browser's: if the user came from inside the app it steps
 * back in history (no duplicate entry, scroll restored); on a direct visit it links to `fallback`.
 */
export function BackLink({ fallback, children, className }: { fallback: string; children: React.ReactNode; className?: string }) {
  const navigate = useNavigate();
  const { key } = useLocation();
  const hasHistory = key !== "default";

  return (
    <Link
      to={fallback}
      onClick={(e) => {
        if (!hasHistory || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(-1);
      }}
      className={cn(
        "inline-flex h-9 items-center gap-1 rounded-full pl-2 pr-3.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      <ChevronLeft className="size-4" aria-hidden="true" />
      {children}
    </Link>
  );
}
