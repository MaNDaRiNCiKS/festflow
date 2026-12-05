import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { upcoming, useFestivals } from "@/lib/festivals";
import { formatCurrency } from "@/lib/utils";
import { genreLabel } from "@/data/festivals";

/** Calendar of the next festivals as ticket stubs: date | details | price. */
export function UpcomingSection() {
  const all = useFestivals();
  const festivals = all && upcoming(all).slice(0, 5);

  return (
    <section className="container pt-14 sm:pt-20">
      <SectionHeader eyebrow="Календар" title="Незабаром на сцені" linkLabel="Усі дати" linkTo="/catalog" />
      <ul className="space-y-3">
        {!festivals
          ? Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-24 rounded-3xl" />)
          : festivals.map((f) => {
              const d = new Date(f.date);
              return (
                <li key={f.id}>
                  <Link
                    to={`/festival/${f.slug}`}
                    className="group flex items-stretch overflow-hidden rounded-3xl border bg-card outline-none transition-colors hover:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <div className="flex w-20 shrink-0 flex-col items-center justify-center border-r-2 border-dashed py-4 sm:w-28">
                      <span className="font-display text-3xl font-bold leading-none sm:text-4xl">{d.getDate()}</span>
                      <span className="eyebrow mt-1">{d.toLocaleString("uk-UA", { month: "short" })}</span>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-4 sm:px-6">
                      <h3 className="truncate text-base font-bold sm:text-xl">{f.name}</h3>
                      <p className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {f.city}
                          <span className="hidden sm:inline"> · {f.genres.slice(0, 2).map(genreLabel).join(", ")}</span>
                        </span>
                      </p>
                    </div>
                    <div className="hidden shrink-0 flex-col items-end justify-center px-6 min-[480px]:flex">
                      <span className="text-xs text-muted-foreground">від</span>
                      <span className="whitespace-nowrap font-semibold">{formatCurrency(f.minPrice)}</span>
                    </div>
                    <div className="flex shrink-0 items-center pr-4 sm:pr-6">
                      <span className="grid size-10 place-items-center rounded-full bg-muted transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
      </ul>
    </section>
  );
}
