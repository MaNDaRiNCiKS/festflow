import type { ReactNode } from "react";

/** Titled block of the festival page. */
export function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}
