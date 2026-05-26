import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GENRES_LIST } from "@/data/festivals";
import { SectionHeader } from "./SectionHeader";

const GRADIENT_PRESETS = [
  "from-red-500/30 to-orange-500/30",
  "from-purple-500/30 to-pink-500/30",
  "from-blue-500/30 to-cyan-500/30",
  "from-amber-500/30 to-yellow-500/30",
  "from-emerald-500/30 to-teal-500/30",
  "from-rose-500/30 to-red-500/30",
  "from-indigo-500/30 to-violet-500/30",
  "from-fuchsia-500/30 to-purple-500/30",
  "from-cyan-500/30 to-blue-500/30",
  "from-slate-500/30 to-zinc-500/30",
];

export function Categories() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Категорії"
          title="На будь-який смак"
          description="Від інтимних джем-сейшнів до стадіонних шоу — знайди фестиваль під свій настрій"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {GENRES_LIST.map((genre, i) => (
            <motion.div
              key={genre.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
            >
              <Link
                to={`/catalog?genre=${genre.key}`}
                className="relative block aspect-[5/4] sm:aspect-square rounded-2xl border border-border bg-card overflow-hidden group hover:border-brand-500/40 transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${GRADIENT_PRESETS[i % GRADIENT_PRESETS.length]} opacity-50 group-hover:opacity-100 transition-opacity`}
                />
                <div className="absolute inset-0 bg-grid-pattern-light dark:bg-grid-pattern bg-[size:20px_20px] opacity-30" />
                <div className="relative h-full flex flex-col justify-between p-4 sm:p-5">
                  <div className="text-3xl sm:text-4xl transition-transform group-hover:scale-125 group-hover:rotate-12 duration-500">
                    {genre.emoji}
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <span className="font-display font-bold text-sm sm:text-base tracking-tight">
                      {genre.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:text-brand-500 group-hover:rotate-45" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
