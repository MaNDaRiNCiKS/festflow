import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";
import { fromISODate, monthGrid, toISODate } from "@/lib/date";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];
const monthTitle = new Intl.DateTimeFormat("uk-UA", { month: "long", year: "numeric" });
const dayLabel = new Intl.DateTimeFormat("uk-UA", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
};

interface CalendarProps {
  id?: string;
  /** Selected day as "yyyy-mm-dd". */
  value: string | null;
  onSelect: (iso: string) => void;
  /** Inclusive bounds as "yyyy-mm-dd"; days outside are disabled. */
  min?: string | null;
  max?: string | null;
}

/** Month calendar: Monday-first, Ukrainian labels, arrow keys / PageUp / PageDown / Home / End to move. */
export function Calendar({ id, value, onSelect, min, max }: CalendarProps) {
  const todayISO = toISODate(new Date());
  const [focused, setFocused] = useState(() => (value ? fromISODate(value) : new Date()));
  const grid = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const focusedISO = toISODate(focused);

  // After keyboard moves, follow the roving tabindex with real focus.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${focusedISO}"]`)?.focus();
  }, [focusedISO]);

  const isDisabled = (iso: string) => (!!min && iso < min) || (!!max && iso > max);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const weekday = (focused.getDay() + 6) % 7;
    const next: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      Home: () => addDays(focused, -weekday),
      End: () => addDays(focused, 6 - weekday),
      PageUp: () => addMonths(focused, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focused, e.shiftKey ? 12 : 1),
    };
    if (!next[e.key]) return;
    e.preventDefault();
    moveFocus.current = true;
    setFocused(next[e.key]());
  };

  const title = monthTitle.format(focused);
  const month = focused.getMonth();

  return (
    <div id={id} className="w-[17.5rem] max-w-full select-none">
      <div className="mb-2 flex items-center justify-between gap-2">
        <Button variant="ghost" size="icon-sm" aria-label="Попередній місяць" onClick={() => setFocused(addMonths(focused, -1))}>
          <ChevronLeft />
        </Button>
        <div className="text-sm font-semibold first-letter:uppercase" aria-live="polite">{title}</div>
        <Button variant="ghost" size="icon-sm" aria-label="Наступний місяць" onClick={() => setFocused(addMonths(focused, 1))}>
          <ChevronRight />
        </Button>
      </div>

      <div className="grid grid-cols-7 text-center text-xs text-muted-foreground" aria-hidden="true">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1.5">{d}</div>
        ))}
      </div>

      <div ref={grid} role="group" aria-label={title} className="grid grid-cols-7 gap-0.5" onKeyDown={onKeyDown}>
        {monthGrid(focused).map((day) => {
          const iso = toISODate(day);
          const selected = iso === value;
          const disabled = isDisabled(iso);
          return (
            <button
              key={iso}
              type="button"
              data-day={iso}
              tabIndex={iso === focusedISO ? 0 : -1}
              disabled={disabled}
              aria-pressed={selected}
              aria-current={iso === todayISO ? "date" : undefined}
              aria-label={dayLabel.format(day)}
              onClick={() => {
                setFocused(day);
                onSelect(iso);
              }}
              className={cn(
                "relative grid aspect-square place-items-center rounded-full text-sm tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30",
                day.getMonth() !== month && "text-muted-foreground/60",
                selected ? "bg-primary font-semibold text-primary-foreground" : "hover:bg-accent",
                iso === todayISO && !selected && "font-semibold text-primary"
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
