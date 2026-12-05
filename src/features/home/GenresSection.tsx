import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GENRES_LIST } from "@/data/festivals";

export function GenresSection() {
  return (
    <section className="container pt-14 sm:pt-20">
      <SectionHeader eyebrow="Жанри" title="На будь-який смак" />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {GENRES_LIST.map(({ key, label, icon: Icon }) => (
          <li key={key}>
            <Link
              to={`/catalog?genre=${key}`}
              className="group flex h-full min-h-24 flex-col justify-between gap-4 rounded-3xl border bg-card p-4 outline-none transition-colors hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring sm:min-h-32 sm:p-5"
            >
              <span className="flex items-start justify-between">
                <Icon className="size-6 text-primary group-hover:text-background" strokeWidth={1.75} aria-hidden="true" />
                <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold sm:text-lg">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
