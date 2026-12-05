import { Calendar, Heart, MapPin, Share2, Shield, Ticket } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TicketNotch } from "@/features/festivals/TicketNotch";
import { useFavorites } from "@/hooks/useFavorites";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import type { Festival } from "@/types";

export function shareFestival(festival: Festival) {
  if (navigator.share) navigator.share({ title: festival.name, url: window.location.href }).catch(() => {});
  else {
    void navigator.clipboard.writeText(window.location.href);
    toast.success("Посилання скопійовано");
  }
}

/** Desktop buy panel styled as a ticket. Phones get MobileBuyBar instead of its button. */
export function PurchaseCard({ festival, isOver, onBuy }: { festival: Festival; isOver: boolean; onBuy: () => void }) {
  const { toggle, isFavorite } = useFavorites();
  const fav = isFavorite(festival.id);
  const info = [
    { Icon: Calendar, label: "Коли", value: formatDate(festival.date) },
    { Icon: MapPin, label: "Де", value: `${festival.venue}, ${festival.city}, ${festival.country}` },
    { Icon: Shield, label: "Організатор", value: festival.organizer },
  ];

  return (
    <div className="overflow-hidden rounded-3xl border bg-card">
      <div className="space-y-4 p-5 sm:p-6">
        <div>
          <div className="text-sm text-muted-foreground">Квитки від</div>
          <div className="font-display text-4xl font-extrabold tracking-tight">{formatCurrency(festival.minPrice)}</div>
          <div className="text-sm text-muted-foreground">до {formatCurrency(festival.maxPrice)}</div>
        </div>
        <Button size="lg" className="hidden w-full lg:inline-flex" disabled={isOver} onClick={onBuy}>
          <Ticket />
          {isOver ? "Фестиваль завершився" : "Обрати місця та купити"}
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={() => void toggle(festival)} aria-pressed={fav}>
            <Heart className={cn(fav && "fill-hot text-hot")} />
            {fav ? "В обраному" : "В обране"}
          </Button>
          <Button variant="outline" onClick={() => shareFestival(festival)}>
            <Share2 /> Поділитись
          </Button>
        </div>
      </div>
      <TicketNotch />
      <dl className="space-y-4 p-5 sm:p-6">
        {info.map(({ Icon, label, value }) => (
          <div key={label} className="flex gap-3">
            <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="text-sm font-medium">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
