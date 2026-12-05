import { Marquee } from "@/components/magicui/marquee";
import { useFestivals } from "@/lib/festivals";

/** Running line of headliners, like a festival poster strip. */
export function ArtistsMarquee() {
  const names = [...new Set(useFestivals()?.flatMap((f) => f.artists.filter((a) => a.role === "headliner").map((a) => a.name)) ?? [])];
  if (names.length === 0) return null;

  return (
    <section aria-label="Хедлайнери сезону" className="mt-10 border-y bg-card/50 py-4 sm:mt-14">
      <Marquee duration={50} className="[--gap:2.5rem]">
        {names.map((n) => (
          <span key={n} className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-bold sm:text-3xl">
            {n}
            <span aria-hidden="true" className="text-primary">✦</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
