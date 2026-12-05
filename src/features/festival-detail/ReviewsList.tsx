import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn, formatDateShort } from "@/lib/utils";
import type { Festival } from "@/types";

export function ReviewsList({ reviews }: { reviews: Festival["reviews"] }) {
  if (reviews.length === 0) return <p className="text-muted-foreground">Поки немає відгуків.</p>;
  return (
    <ul className="space-y-3">
      {reviews.map((r) => (
        <li key={r.id} className="flex gap-3 rounded-3xl border bg-card p-4 sm:p-5">
          <Avatar>
            {r.avatar && <AvatarImage src={r.avatar} alt="" />}
            <AvatarFallback>{r.user.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="font-semibold">{r.user}</span>
              <span className="flex" aria-label={`Оцінка ${r.rating} з 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden="true" className={cn("size-3.5", i < r.rating ? "fill-warning text-warning" : "text-muted-foreground/30")} />
                ))}
              </span>
            </div>
            <div className="mb-2 text-xs text-muted-foreground">{formatDateShort(r.date)}</div>
            <p className="text-sm leading-relaxed text-muted-foreground">{r.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
