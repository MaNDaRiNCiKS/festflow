import { Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

/** Floats right above the phone tab bar. */
export function MobileBuyBar({ minPrice, onBuy }: { minPrice: number; onBuy: () => void }) {
  return (
    <div className="fixed inset-x-3 bottom-[calc(5.25rem+max(0.75rem,env(safe-area-inset-bottom)))] z-30 mx-auto flex max-w-md items-center gap-3 rounded-full border bg-card/95 p-1.5 pl-5 shadow-2xl shadow-black/20 backdrop-blur-md lg:hidden">
      <div className="min-w-0">
        <div className="text-xs text-muted-foreground">від</div>
        <div className="whitespace-nowrap font-display text-lg font-bold leading-tight">{formatCurrency(minPrice)}</div>
      </div>
      <Button size="lg" className="flex-1" onClick={onBuy}>
        <Ticket /> Купити
      </Button>
    </div>
  );
}
