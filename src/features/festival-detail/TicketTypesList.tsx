import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import type { TicketType } from "@/types";

export function TicketTypesList({ ticketTypes }: { ticketTypes: TicketType[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {ticketTypes.map((t) => (
        <li key={t.id} className="flex flex-col rounded-3xl border bg-card p-5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold">{t.name}</h3>
            {t.available > 0 && t.available / t.total < 0.15 && <Badge variant="warning" size="sm">Залишилось мало</Badge>}
            {t.available === 0 && <Badge variant="secondary" size="sm">Розпродано</Badge>}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
          <ul className="mb-5 mt-4 space-y-2">
            {t.perks.map((perk) => (
              <li key={perk} className="flex items-start gap-2 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {perk}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-end justify-between gap-3 border-t border-dashed pt-4">
            <span className="font-display text-2xl font-bold">{formatCurrency(t.price)}</span>
            <span className="text-xs text-muted-foreground">
              {t.available} / {t.total} доступно
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
