import { Calendar, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { genreLabel } from "@/data/festivals";
import { formatDateShort } from "@/lib/utils";
import type { Festival } from "@/types";

export function FestivalHeader({ festival }: { festival: Festival }) {
  const meta = [
    { Icon: Calendar, text: `${formatDateShort(festival.date)} — ${formatDateShort(festival.endDate)}` },
    { Icon: MapPin, text: `${festival.venue}, ${festival.city}` },
    { Icon: Star, text: `${festival.rating} · ${festival.reviewsCount.toLocaleString("uk-UA")} відгуків` },
  ];

  return (
    <header className="space-y-5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted sm:aspect-[21/9]">
        <img src={festival.banner} alt="" className="size-full object-cover" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 sm:left-5 sm:top-5">
          {festival.trending && <Badge variant="hot" size="lg">Хіт продажів</Badge>}
          {festival.genres.slice(0, 3).map((g) => (
            <Badge key={g} variant="overlay" size="lg">{genreLabel(g)}</Badge>
          ))}
        </div>
      </div>

      <div>
        <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl xl:text-6xl">{festival.name}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{festival.tagline}</p>
      </div>

      <ul className="flex flex-wrap gap-2">
        {meta.map(({ Icon, text }) => (
          <li key={text} className="inline-flex min-h-9 max-w-full items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm">
            <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="min-w-0">{text}</span>
          </li>
        ))}
      </ul>
    </header>
  );
}
