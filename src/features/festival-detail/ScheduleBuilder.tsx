import { useMutation, useQuery } from "convex/react";
import { AlertTriangle, CalendarCheck2, CalendarPlus, MapPin } from "lucide-react";
import { api } from "@convex/_generated/api";
import { findConflicts } from "@convex/shared/venue";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRequireSignIn } from "@/lib/auth";
import { cn, formatDateShort } from "@/lib/utils";
import type { Festival } from "@/types";

const dayDate = (start: string, day: number) => {
  const d = new Date(start);
  d.setDate(d.getDate() + day - 1);
  return formatDateShort(d);
};

/** Timetable by day; the user stars sets and sees overlaps between picked ones. */
export function ScheduleBuilder({ festival }: { festival: Festival }) {
  const picks = useQuery(api.schedule.picks, { festivalId: festival.id }) ?? [];
  const toggle = useMutation(api.schedule.toggle);
  const requireSignIn = useRequireSignIn();

  const picked = festival.artists.filter((a) => picks.includes(a.id));
  const conflicts = findConflicts(picked);
  const conflicted = new Set(conflicts.flat().map((a) => a.id));
  const days = [...new Set(festival.artists.map((a) => a.day ?? 1))].sort((a, b) => a - b);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <CalendarCheck2 className="size-4 text-primary" aria-hidden="true" />
        Обрано виступів: <span className="font-semibold text-foreground">{picked.length}</span>
        {conflicts.length > 0 && (
          <Badge variant="warning" data-testid="schedule-conflicts">
            <AlertTriangle /> {conflicts.length} накладок у часі
          </Badge>
        )}
      </div>

      {days.map((day) => (
        <div key={day}>
          <h3 className="mb-3 text-lg font-bold">
            День {day} <span className="text-sm font-normal text-muted-foreground">· {dayDate(festival.date, day)}</span>
          </h3>
          <ul className="space-y-2">
            {festival.artists
              .filter((a) => (a.day ?? 1) === day)
              .sort((a, b) => (a.start ?? "").localeCompare(b.start ?? ""))
              .map((a) => {
                const on = picks.includes(a.id);
                const clash = conflicted.has(a.id);
                return (
                  <li
                    key={a.id}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border bg-card p-2 pl-3 transition-colors sm:gap-4 sm:pl-4",
                      on && "border-primary/60",
                      clash && "border-warning/70"
                    )}
                  >
                    <div className="w-[4.5rem] shrink-0 font-mono text-xs leading-tight text-muted-foreground sm:w-24 sm:text-sm">
                      {a.start}
                      <span className="hidden sm:inline">–</span>
                      <br className="sm:hidden" />
                      {a.end}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{a.name}</div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="size-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">{a.stage}</span>
                        {clash && <span className="shrink-0 text-warning">· накладка</span>}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant={on ? "default" : "outline"}
                      aria-pressed={on}
                      aria-label={on ? `Прибрати ${a.name} з розкладу` : `Додати ${a.name} в розклад`}
                      onClick={() => requireSignIn() && void toggle({ festivalId: festival.id, artistId: a.id })}
                    >
                      {on ? <CalendarCheck2 /> : <CalendarPlus />}
                      <span className="hidden sm:inline">{on ? "У розкладі" : "Додати"}</span>
                    </Button>
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </div>
  );
}
