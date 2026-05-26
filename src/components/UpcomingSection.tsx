import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, MapPin, Ticket } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { Skeleton } from './ui/skeleton';
import { Badge } from './ui/badge';
import { api } from '@/api/festivals';
import { formatCurrency, formatDateShort, getDaysUntil, cn } from '@/lib/utils';
import type { Festival } from '@/types';

export function UpcomingSection() {
  const [festivals, setFestivals] = useState<Festival[] | null>(null);

  useEffect(() => {
    api.getUpcomingFestivals().then((data) => setFestivals(data.slice(0, 6)));
  }, []);

  return (
    <section className="container py-20 lg:py-28">
      <SectionHeader
        eyebrow="Календар сезону"
        title="Незабаром на сцені"
        description="Запам'ятайте ці дати — квитки розлітаються швидше, ніж сонце сідає над Карпатами."
        linkText="Весь календар"
        linkHref="/catalog"
      />

      <div className="mt-10 rounded-3xl border border-border/60 overflow-hidden glass">
        {!festivals
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="grid grid-cols-12 gap-4 p-5 border-b border-border/40 last:border-0">
                <Skeleton className="col-span-2 h-16 rounded-xl" />
                <div className="col-span-7 space-y-2">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <Skeleton className="col-span-3 h-16 rounded-xl" />
              </div>
            ))
          : festivals.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  to={`/festival/${f.slug}`}
                  className="group grid grid-cols-12 gap-3 sm:gap-5 p-4 sm:p-5 items-center border-b border-border/40 last:border-0 hover:bg-brand-500/[0.04] transition-colors"
                >
                  {/* Date block */}
                  <div className="col-span-3 sm:col-span-2 flex flex-col items-center justify-center text-center rounded-xl bg-gradient-to-br from-brand-500/15 to-transparent border border-brand-500/20 py-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-brand-500">
                      {new Date(f.date).toLocaleString('uk-UA', { month: 'short' })}
                    </span>
                    <span className="text-2xl sm:text-3xl font-display font-bold leading-none mt-1">
                      {new Date(f.date).getDate()}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground mt-1">
                      {new Date(f.date).getFullYear()}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="col-span-6 sm:col-span-7 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      {f.genres.slice(0, 2).map((g) => (
                        <Badge key={g} variant="muted" className="text-[10px]">
                          {g}
                        </Badge>
                      ))}
                      {getDaysUntil(f.date) <= 30 && getDaysUntil(f.date) > 0 && (
                        <Badge variant="glow" className="text-[10px]">
                          {getDaysUntil(f.date)} днів
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold truncate group-hover:text-brand-500 transition-colors">
                      {f.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs sm:text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" /> {f.city}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> {formatDateShort(f.date)} — {formatDateShort(f.endDate)}
                      </span>
                    </div>
                  </div>

                  {/* Price + CTA */}
                  <div className="col-span-3 flex items-center justify-end gap-2 sm:gap-4">
                    <div className="text-right">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1 justify-end">
                        <Ticket className="w-3 h-3" /> від
                      </div>
                      <div className="font-display font-bold text-base sm:text-lg whitespace-nowrap">
                        {formatCurrency(f.minPrice)}
                      </div>
                    </div>
                    <div
                      className={cn(
                        'hidden sm:flex w-10 h-10 rounded-full items-center justify-center',
                        'border border-border bg-background group-hover:bg-brand-500 group-hover:border-brand-500',
                        'group-hover:text-white transition-all group-hover:rotate-45'
                      )}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
      </div>
    </section>
  );
}
