import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { INFO_PAGES } from '@/data/pages';
import { cn } from '@/lib/utils';
import NotFoundPage from './NotFoundPage';

const GROUP_LABEL = { legal: 'Правова інформація', support: 'Підтримка', organizers: 'Для організаторів' };

export default function InfoPage() {
  const { slug = '' } = useParams();
  const page = INFO_PAGES[slug];
  if (!page) return <NotFoundPage />;
  const related = Object.entries(INFO_PAGES).filter(([, p]) => p.group === page.group);

  return (
    <div className="container max-w-5xl pt-6 sm:pt-10">
      {/* minmax(0,1fr): the side nav's long links must not widen the column past the screen. */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-10">
        <article className="min-w-0">
          <div className="eyebrow mb-3">{GROUP_LABEL[page.group]}</div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{page.title}</h1>
          {page.updated && <p className="mt-2 text-sm text-muted-foreground">Оновлено {page.updated}</p>}
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{page.intro}</p>

          <div className="mt-10 space-y-8">
            {page.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="mb-3 text-lg font-bold sm:text-xl">{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="text-muted-foreground leading-relaxed mb-3 break-words">{p}</p>
                ))}
                {s.list && (
                  <ul className="space-y-2">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-2.5 text-muted-foreground leading-relaxed break-words">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span className="min-w-0">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>

        <aside className="order-first h-fit min-w-0 lg:order-none lg:sticky lg:top-6">
          <nav aria-label={GROUP_LABEL[page.group]} className="flex lg:flex-col gap-1 overflow-x-auto scrollbar-hidden -mx-1 px-1">
            {related.map(([key, p]) => (
              <Link
                key={key}
                to={`/info/${key}`}
                aria-current={key === slug ? 'page' : undefined}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-sm transition-colors',
                  key === slug ? 'bg-foreground font-medium text-background' : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                )}
              >
                {p.title}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </div>
  );
}
