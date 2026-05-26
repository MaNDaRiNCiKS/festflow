import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <div className="font-display text-[120px] sm:text-[180px] leading-none font-bold tracking-tighter bg-gradient-to-br from-brand-500 to-brand-700 bg-clip-text text-transparent">
          404
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3 mt-4">
          Сцена опустіла.
        </h1>
        <p className="text-muted-foreground mb-8">
          Сторінку, яку ти шукаєш, або скасовано, або вона ніколи не існувала. Повернись на головну — там вечірка триває.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild variant="brand" size="lg">
            <Link to="/">
              <Home className="w-4 h-4" />
              На головну
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/catalog">
              <Search className="w-4 h-4" />
              Шукати у каталозі
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
