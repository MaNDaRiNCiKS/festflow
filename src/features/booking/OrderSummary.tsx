import { Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import type { OrderLine } from "./types";

export function OrderSummary({ lines, total, countdown, onNext }: { lines: OrderLine[]; total: number; countdown: string | null; onNext: () => void }) {
  return (
    <aside className="h-fit space-y-4 rounded-3xl border bg-background p-5 lg:sticky lg:top-0">
      <h3 className="text-lg font-bold">Ваше замовлення</h3>
      {countdown && (
        <p className="flex items-center gap-2 rounded-full bg-warning/15 px-3 py-1.5 text-xs font-medium text-warning" data-testid="hold-timer">
          <Timer className="size-3.5" aria-hidden="true" /> Місця заброньовано ще {countdown}
        </p>
      )}
      {lines.length === 0 ? (
        <p className="text-sm text-muted-foreground">Оберіть місця на схемі або квитки в зону без місць.</p>
      ) : (
        <ul className="max-h-48 space-y-2 overflow-y-auto text-sm">
          {lines.map((l) => (
            <li key={l.key} className="flex justify-between gap-3">
              <span className="min-w-0 text-muted-foreground">{l.label}</span>
              <span className="shrink-0 font-medium tabular-nums">{formatCurrency(l.total)}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-baseline justify-between border-t border-dashed pt-4">
        <span className="font-medium">Разом</span>
        <span className="font-display text-2xl font-bold tabular-nums" data-testid="order-total">{formatCurrency(total)}</span>
      </div>
      <Button size="lg" className="w-full" disabled={total === 0} onClick={onNext}>
        Далі
      </Button>
    </aside>
  );
}
