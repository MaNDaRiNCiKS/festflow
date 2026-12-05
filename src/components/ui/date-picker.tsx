import { useEffect, useId, useState } from "react";
import { CalendarDays, X } from "lucide-react";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Button } from "./button";
import { fieldClass } from "./input";
import { isoToTyped, maskTypedDate, parseTypedDate, toISODate } from "@/lib/date";
import { cn } from "@/lib/utils";

interface DatePickerProps {
  /** "yyyy-mm-dd" or null. */
  value: string | null;
  onChange: (iso: string | null) => void;
  label: string;
  min?: string | null;
  max?: string | null;
  className?: string;
}

/**
 * Date field you can type into ("дд.мм.рррр", dots are added automatically) or pick from a calendar.
 * The value only changes once the typed date is complete and real; anything else is flagged invalid.
 */
export function DatePicker({ value, onChange, label, min, max, className }: DatePickerProps) {
  const id = useId();
  const [text, setText] = useState(isoToTyped(value));
  const [open, setOpen] = useState(false);

  // Follow outside changes (calendar pick, "reset filters").
  useEffect(() => setText(isoToTyped(value)), [value]);

  const parsed = parseTypedDate(text);
  const outOfRange = typeof parsed === "string" && ((!!min && parsed < min) || (!!max && parsed > max));
  const invalid = (text.length === 10 && parsed === undefined) || outOfRange;

  const onType = (raw: string) => {
    const next = maskTypedDate(raw);
    setText(next);
    const iso = parseTypedDate(next);
    if (iso === null) onChange(null);
    else if (iso && !((min && iso < min) || (max && iso > max))) onChange(iso);
  };

  const pick = (iso: string | null) => {
    onChange(iso);
    setOpen(false);
  };

  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={id} className="text-xs text-muted-foreground">{label}</label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="дд.мм.рррр"
          maxLength={10}
          value={text}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? `${id}-err` : undefined}
          onChange={(e) => onType(e.target.value)}
          // Leaving a half-typed date restores the last valid one instead of keeping garbage.
          onBlur={() => parsed === undefined && setText(isoToTyped(value))}
          className={cn(fieldClass, "h-11 pr-20 tabular-nums")}
        />
        <div className="absolute inset-y-0 right-1 flex items-center">
          {value && (
            <Button variant="ghost" size="icon-sm" aria-label={`Очистити: ${label}`} onClick={() => pick(null)}>
              <X />
            </Button>
          )}
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Обрати дату: ${label}`} />}>
              <CalendarDays />
            </PopoverTrigger>
            <PopoverContent
              align="end"
              // Open on the selected (or today's) day so arrow keys work right away.
              initialFocus={() => document.getElementById(`${id}-cal`)?.querySelector<HTMLElement>('[data-day][tabindex="0"]') ?? true}
            >
              <Calendar id={`${id}-cal`} value={value} onSelect={pick} min={min} max={max} />
              <div className="mt-2 flex justify-between border-t pt-2">
                <Button variant="ghost" size="sm" onClick={() => pick(null)}>Очистити</Button>
                <Button variant="ghost" size="sm" onClick={() => pick(toISODate(new Date()))}>Сьогодні</Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      {invalid && (
        <p id={`${id}-err`} className="text-xs text-destructive">
          {outOfRange ? "Дата поза допустимим періодом" : "Такої дати немає"}
        </p>
      )}
    </div>
  );
}
