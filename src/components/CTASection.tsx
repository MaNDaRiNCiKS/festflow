import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Music } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';

export function CTASection() {
  return (
    <section className="container py-20 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-brand-500/20"
      >
        {/* gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-500 to-brand-700" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.08]" />

        {/* floating glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-black/20 blur-3xl" />

        <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24 text-white">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-xs font-mono uppercase tracking-wider">Долучайся до руху</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              Більше не пропускай <br />
              <span className="italic font-light">жодного концерту.</span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-white/85 max-w-xl">
              Підпишись на персональні рекомендації, отримуй ранній доступ до квитків та ексклюзивні промокоди прямо на пошту.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Button asChild size="xl" className="bg-white text-brand-600 hover:bg-white/90 shadow-xl">
                <Link to="/catalog">
                  Дивитись каталог
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:text-white bg-transparent">
                <Link to="/profile">Створити акаунт</Link>
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-xl">
              {[
                { icon: Music, value: '200+', label: 'фестивалів' },
                { icon: Zap, value: '24/7', label: 'підтримка' },
                { icon: Sparkles, value: '0%', label: 'прихованих комісій' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label}>
                  <Icon className="w-5 h-5 mb-2 text-white/80" />
                  <div className="font-display text-2xl font-bold">{value}</div>
                  <div className="text-xs text-white/70 font-mono uppercase tracking-wider mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
