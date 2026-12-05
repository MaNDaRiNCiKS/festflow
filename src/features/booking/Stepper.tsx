import { cn } from "@/lib/utils";
import type { Step } from "./types";

const STEPS: { key: Step; label: string }[] = [
  { key: "seats", label: "Місця" },
  { key: "details", label: "Дані" },
  { key: "pay", label: "Оплата" },
];

export function Stepper({ step }: { step: Step }) {
  const current = STEPS.findIndex((s) => s.key === step);
  return (
    <ol className="grid grid-cols-3 gap-2 text-xs" aria-label="Кроки оформлення">
      {STEPS.map((s, i) => (
        <li key={s.key} aria-current={i === current ? "step" : undefined} className="min-w-0">
          <span className={cn("block h-1.5 rounded-full transition-colors", i <= current ? "bg-primary" : "bg-muted")} />
          <span className={cn("mt-2 block truncate", i === current ? "font-medium text-foreground" : "text-muted-foreground")}>
            {i + 1}. {s.label}
          </span>
        </li>
      ))}
    </ol>
  );
}
