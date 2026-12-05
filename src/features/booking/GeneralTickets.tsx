import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency } from "@/lib/utils";
import type { TicketType } from "@/types";

/** Counters for standing zones (no seat to pick). */
export function GeneralTickets({
  ticketTypes, quantities, activeZone, onChange,
}: { ticketTypes: TicketType[]; quantities: Record<string, number>; activeZone: string | null; onChange: (id: string, delta: number) => void }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3">
      {ticketTypes.map((t) => (
        <li
          key={t.id}
          data-testid={`ga-${t.id}`}
          data-active={activeZone === t.id || undefined}
          className="flex items-center justify-between gap-3 rounded-2xl border p-3 pl-4 transition-colors data-[active]:border-primary data-[active]:bg-primary/10"
        >
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{t.name}</div>
            <div className="text-xs text-muted-foreground">{formatCurrency(t.price)} · без місця</div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button size="icon-sm" variant="outline" aria-label={`Менше ${t.name}`} onClick={() => onChange(t.id, -1)} disabled={!quantities[t.id]}>
              <Minus />
            </Button>
            <span className={cn("w-7 text-center font-semibold tabular-nums")} aria-live="polite">{quantities[t.id] ?? 0}</span>
            <Button size="icon-sm" variant="outline" aria-label={`Більше ${t.name}`} onClick={() => onChange(t.id, 1)} disabled={t.available === 0}>
              <Plus />
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
