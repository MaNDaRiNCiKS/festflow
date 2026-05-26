import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { FestivalCard, FestivalCardSkeleton } from './FestivalCard';
import { api } from '@/api/festivals';
import type { Festival } from '@/types';

export function TrendingSection() {
  const [festivals, setFestivals] = useState<Festival[] | null>(null);

  useEffect(() => {
    api.getTrendingFestivals().then((data) => setFestivals(data.slice(0, 4)));
  }, []);

  return (
    <section className="container py-20 lg:py-28">
      <SectionHeader
        eyebrow="Зараз у тренді"
        title="Найгарячіші події місяця"
        description="Найбільш обговорювані фестивалі, які збирають натовпи зараз."
        linkText="Каталог"
        linkHref="/catalog"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mt-10">
        {!festivals
          ? Array.from({ length: 4 }).map((_, i) => <FestivalCardSkeleton key={i} />)
          : festivals.map((festival, i) => (
              <motion.div
                key={festival.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <FestivalCard festival={festival} />
              </motion.div>
            ))}
      </div>
    </section>
  );
}
