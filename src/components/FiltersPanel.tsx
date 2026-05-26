import { motion } from 'framer-motion';
import { X, SlidersHorizontal } from 'lucide-react';
import { useFiltersStore } from '@/store/filtersStore';
import { CITIES, GENRES_LIST } from '@/data/festivals';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Slider } from './ui/slider';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { formatCurrency, cn } from '@/lib/utils';

export function FiltersPanel({ onClose }: { onClose?: () => void }) {
  const {
    city,
    genres,
    priceRange,
    dateFrom,
    dateTo,
    setCity,
    toggleGenre,
    setPriceRange,
    setDateFrom,
    setDateTo,
    reset,
  } = useFiltersStore();

  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-brand-500" />
          <h3 className="font-display text-lg font-semibold">Фільтри</h3>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={reset} className="text-xs">
            Скинути
          </Button>
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose} className="lg:hidden">
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* City */}
      <div className="space-y-2">
        <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          Місто
        </Label>
        <Select value={city} onValueChange={setCity}>
          <SelectTrigger>
            <SelectValue placeholder="Усі міста" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Усі міста</SelectItem>
            {CITIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Genres */}
      <div className="space-y-3">
        <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          Жанри
        </Label>
        <div className="flex flex-wrap gap-2">
          {GENRES_LIST.map(({ key, label, emoji }) => {
            const active = genres.includes(key);
            return (
              <motion.button
                key={key}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleGenre(key)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                  active
                    ? 'bg-brand-500 border-brand-500 text-white shadow-glow'
                    : 'bg-card border-border hover:border-brand-500/50 hover:text-foreground text-muted-foreground'
                )}
              >
                <span>{emoji}</span>
                {label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Ціна квитка
          </Label>
          <span className="text-xs font-mono text-brand-500">
            {formatCurrency(priceRange[0])} – {formatCurrency(priceRange[1])}
          </span>
        </div>
        <Slider
          value={priceRange}
          onValueChange={(v) => setPriceRange([v[0], v[1]])}
          min={0}
          max={10000}
          step={100}
          className="py-2"
        />
        <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
          <span>₴0</span>
          <span>₴10 000+</span>
        </div>
      </div>

      {/* Dates */}
      <div className="space-y-2">
        <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          Період
        </Label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="date"
            value={dateFrom ?? ''}
            onChange={(e) => setDateFrom(e.target.value || null)}
            className="text-xs"
          />
          <Input
            type="date"
            value={dateTo ?? ''}
            onChange={(e) => setDateTo(e.target.value || null)}
            className="text-xs"
          />
        </div>
      </div>
    </div>
  );
}
