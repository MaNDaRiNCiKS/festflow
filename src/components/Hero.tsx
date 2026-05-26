import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Sparkles, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FESTIVALS } from "@/data/festivals";
import { formatDateShort } from "@/lib/utils";

export function Hero() {
  const featured = FESTIVALS.find((f) => f.featured && f.trending) ?? FESTIVALS[0];

  return (
    <section className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-pattern-light dark:bg-grid-pattern bg-[size:40px_40px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-radial-fade opacity-80 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-500/20 blur-[100px] rounded-full" />
        <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-brand-600/15 blur-[120px] rounded-full" />
      </div>

      <div className="container">
        <div className="grid lg:grid-cols-[1.1fr,1fr] gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/5 text-brand-500 text-xs font-mono uppercase tracking-wider mb-6"
            >
              <Sparkles className="h-3 w-3" />
              Літо 2026 вже на платформі
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.95]"
            >
              Live music{" "}
              <span className="relative inline-block">
                <span className="text-gradient-brand">без меж</span>
                <svg
                  viewBox="0 0 300 12"
                  className="absolute -bottom-2 left-0 w-full h-3 text-brand-500"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2,8 Q75,2 150,5 T298,4"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              та квитки{" "}
              <span className="relative">
                за секунди
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              Знаходь найгарячіші фестивалі України та світу.{" "}
              <span className="text-foreground font-medium">
                Бронюй квитки без черг
              </span>{" "}
              та насолоджуйся живою музикою.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Link to="/catalog">
                <Button variant="brand" size="xl" className="w-full sm:w-auto group">
                  Дивитись каталог
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to={`/festival/${featured.slug}`}>
                <Button variant="outline" size="xl" className="w-full sm:w-auto group">
                  <Play className="h-4 w-4 fill-current" />
                  Подивитись
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex items-center gap-6 sm:gap-8 flex-wrap"
            >
              {[
                { value: "500+", label: "Фестивалів" },
                { value: "120K+", label: "Користувачів" },
                { value: "4.9", label: "Рейтинг" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero banner card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-brand-500/30 via-brand-500/10 to-transparent blur-2xl rounded-3xl" />
            <Link
              to={`/festival/${featured.slug}`}
              className="relative block rounded-3xl overflow-hidden border border-white/10 shadow-2xl group ticker-shadow"
            >
              <div className="aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] relative">
                <img
                  src={featured.banner}
                  alt={featured.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Top right ticket animation */}
                <motion.div
                  animate={{ rotate: [-3, 3, -3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-5 right-5 px-3 py-2 rounded-xl glass-strong border-white/30 text-white shadow-xl"
                >
                  <div className="text-[10px] uppercase tracking-wider opacity-80">
                    Headliner
                  </div>
                  <div className="font-display font-bold text-sm">
                    {featured.artists[0]?.name}
                  </div>
                </motion.div>

                {/* Bottom info */}
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500 text-white text-xs font-bold mb-4 shadow-lg">
                    🔥 Trending now
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                    {featured.name}
                  </h3>
                  <p className="mt-2 text-white/80 max-w-md">
                    {featured.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3 text-sm">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20">
                      <Calendar className="h-4 w-4" />
                      {formatDateShort(featured.date)} — {formatDateShort(featured.endDate)}
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/20">
                      <MapPin className="h-4 w-4" />
                      {featured.city}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
