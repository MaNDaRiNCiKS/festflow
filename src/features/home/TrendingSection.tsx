import { SectionHeader } from "@/components/shared/SectionHeader";
import { FestivalCard, FestivalCardSkeleton } from "@/features/festivals/FestivalCard";
import { useFestivals } from "@/lib/festivals";

export function TrendingSection() {
  const festivals = useFestivals()?.filter((f) => f.trending).slice(0, 4);

  return (
    <section className="container pt-14 sm:pt-20">
      <SectionHeader eyebrow="Зараз у тренді" title="Найгарячіші події" linkLabel="Весь каталог" linkTo="/catalog" />
      {/* Phones: swipeable row of tickets. Desktop: grid. */}
      <div className="scrollbar-hidden -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 xl:grid-cols-4">
        {(festivals ?? Array.from({ length: 4 }, () => null)).map((f, i) => (
          <div key={f?.id ?? i} className="w-[78%] max-w-xs shrink-0 snap-start sm:w-auto sm:max-w-none">
            {f ? <FestivalCard festival={f} className="h-full" /> : <FestivalCardSkeleton />}
          </div>
        ))}
      </div>
    </section>
  );
}
