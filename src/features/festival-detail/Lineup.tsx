import { Music2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Artist } from "@/types";

const ROLE = { headliner: "хедлайнер", main: "основна сцена" } as Record<string, string>;

export function Lineup({ artists }: { artists: Artist[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {artists.map((a) => (
        <li key={a.id} className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted">
          {a.image ? (
            <img src={a.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
          ) : (
            <div className="grid size-full place-items-center">
              <Music2 className="size-8 text-muted-foreground" aria-hidden="true" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          {a.role === "headliner" && (
            <Badge variant="default" size="sm" className="absolute left-3 top-3">Хедлайнер</Badge>
          )}
          <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
            <div className="line-clamp-2 font-display font-bold leading-tight sm:text-lg">{a.name}</div>
            <div className="mt-0.5 text-xs text-white/70">{ROLE[a.role] ?? "спеціальний гість"}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
