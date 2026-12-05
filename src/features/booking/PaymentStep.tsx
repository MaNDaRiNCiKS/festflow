import { useState } from "react";
import { ArrowLeft, CreditCard, Loader2, Lock, Smartphone, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatCurrency } from "@/lib/utils";
import type { OrderLine } from "./types";

const METHODS = [
  ["card", "Картка", CreditCard],
  ["apple", "Apple Pay", Smartphone],
  ["google", "Google Pay", Smartphone],
] as const;

export function PaymentStep({
  lines, total, countdown, paying, onBack, onPay,
}: { lines: OrderLine[]; total: number; countdown: string | null; paying: boolean; onBack: () => void; onPay: () => void }) {
  const [method, setMethod] = useState<(typeof METHODS)[number][0]>("card");

  return (
    <div className="mx-auto w-full max-w-md space-y-5">
      <p className="rounded-2xl border border-dashed border-warning/50 bg-warning/10 p-3 text-xs text-muted-foreground">
        Демо-оплата: це навчальний проєкт, гроші не списуються і дані картки не потрібні.
      </p>
      <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Спосіб оплати">
        {METHODS.map(([k, label, Icon]) => (
          <button
            key={k} type="button" role="radio" aria-checked={method === k} onClick={() => setMethod(k)}
            className={cn(
              "flex min-w-0 flex-col items-center gap-1.5 rounded-2xl border p-3 text-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              method === k ? "border-foreground bg-accent" : "hover:border-foreground/30"
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>
      <div className="space-y-2 rounded-2xl border p-4 text-sm">
        {lines.map((l) => (
          <div key={l.key} className="flex justify-between gap-3">
            <span className="min-w-0 text-muted-foreground">{l.label}</span>
            <span className="shrink-0 tabular-nums">{formatCurrency(l.total)}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-dashed pt-3 font-semibold">
          <span>До сплати</span>
          <span className="tabular-nums">{formatCurrency(total)}</span>
        </div>
        {countdown && (
          <p className="flex items-center gap-1 text-xs text-warning">
            <Timer className="size-3" aria-hidden="true" /> Бронь місць: {countdown}
          </p>
        )}
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="icon" className="size-12" aria-label="Назад" onClick={onBack} disabled={paying}>
          <ArrowLeft />
        </Button>
        <Button size="lg" className="flex-1" onClick={onPay} disabled={paying || total === 0}>
          {paying ? <Loader2 className="animate-spin" /> : <Lock />}
          {paying ? "Обробка платежу…" : `Сплатити ${formatCurrency(total)}`}
        </Button>
      </div>
    </div>
  );
}
