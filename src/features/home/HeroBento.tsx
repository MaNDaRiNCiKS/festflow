import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { useFestivals } from "@/lib/festivals";
import { formatDateShort } from "@/lib/utils";

/** Home hero as a bento grid: headline + search, live stats, featured festival. */
export function HeroBento() {
  const festivals = useFestivals();
  const featured = festivals && (festivals.find((f) => f.featured && f.trending) ?? festivals[0]);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const stats = [
    { value: festivals?.length, label: "фестивалів" },
    { value: festivals && new Set(festivals.map((f) => f.country)).size, label: "країн" },
    { value: festivals && new Set(festivals.flatMap((f) => f.artists.map((a) => a.name))).size, label: "артистів" },
  ];

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/catalog?q=${encodeURIComponent(query.trim())}` : "/catalog");
  };

  return (
    <section className="container grid gap-3 pt-4 sm:gap-4 sm:pt-6 lg:grid-cols-12 lg:pt-8">
      <div className="flex flex-col justify-between gap-8 rounded-3xl bg-primary p-6 text-primary-foreground sm:p-10 lg:col-span-7">
        <div>
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.14em] opacity-70">Сезон 2027 · квитки у продажу</p>
          <h1 className="text-[2.5rem] font-extrabold leading-[0.95] tracking-tight min-[400px]:text-5xl sm:text-6xl xl:text-7xl">
            Live music без меж.
          </h1>
          <p className="mt-4 max-w-md text-base opacity-80 sm:text-lg">
            Фестивалі України та Європи: місце на схемі, свій розклад виступів і QR-квиток у телефоні.
          </p>
        </div>

        <form onSubmit={search} className="flex gap-2 rounded-full bg-primary-foreground/10 p-1.5" role="search">
          <label className="relative flex-1">
            <span className="sr-only">Пошук фестивалів</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 opacity-60" />
            <input
              type="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Артист, місто, фестиваль"
              className="h-11 w-full min-w-0 rounded-full bg-transparent pl-11 pr-3 text-base outline-none placeholder:text-primary-foreground/60 sm:text-sm"
            />
          </label>
          <Button type="submit" variant="contrast" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <span className="hidden min-[400px]:inline">Знайти</span>
            <ArrowRight />
          </Button>
        </form>
      </div>

      {!featured ? (
        <Skeleton className="aspect-[4/3] rounded-3xl lg:col-span-5 lg:row-span-2 lg:aspect-auto" />
      ) : (
        <Link
          to={`/festival/${featured.slug}`}
          className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-muted p-5 text-white outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-7 lg:col-span-5 lg:row-span-2"
        >
          <img src={featured.banner} alt="" className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          {/* Scrim keeps white text readable on any photo. */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-3 sm:left-7 sm:right-7 sm:top-7">
            <Badge variant="overlay" size="lg">Хедлайнер сезону</Badge>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-black transition-transform group-hover:rotate-45">
              <ArrowUpRight className="size-5" />
            </span>
          </div>
          <p className="text-sm text-white/75">
            {formatDateShort(featured.date)} — {formatDateShort(featured.endDate)} · {featured.city}
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">{featured.name}</h2>
          <p className="mt-2 line-clamp-2 text-white/80">{featured.tagline}</p>
        </Link>
      )}

      <dl className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-7">
        {stats.map((s) => (
          <div key={s.label} className="min-w-0 rounded-3xl border bg-card p-4 sm:p-6">
            <dd className="font-display text-2xl font-bold sm:text-4xl">
              {s.value === undefined ? "—" : <NumberTicker value={s.value} />}
            </dd>
            <dt className="mt-1 truncate text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
