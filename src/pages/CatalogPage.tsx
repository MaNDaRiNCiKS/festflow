import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, LayoutGrid } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FestivalCard, FestivalCardSkeleton } from '@/components/FestivalCard';
import { FiltersPanel } from '@/components/FiltersPanel';
import { EmptyState } from '@/components/EmptyState';
import { api } from '@/api/festivals';
import { useFiltersStore } from '@/store/filtersStore';
import { useDebounce } from '@/hooks/useDebounce';
import type { Festival, SortOrder } from '@/types';

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: 'popular', label: 'Найпопулярніші' },
  { value: 'date-asc', label: 'Найближчі за датою' },
  { value: 'date-desc', label: 'Найпізніші' },
  { value: 'price-asc', label: 'Ціна: за зростанням' },
  { value: 'price-desc', label: 'Ціна: за спаданням' },
  { value: 'rating-desc', label: 'За рейтингом' },
];

export default function CatalogPage() {
  const filters = useFiltersStore();
  const debouncedSearch = useDebounce(filters.search, 300);

  const [festivals, setFestivals] = useState<Festival[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    api
      .getFestivals({
        search: debouncedSearch,
        city: filters.city,
        genres: filters.genres,
        priceRange: filters.priceRange,
        dateFrom: filters.dateFrom,
        dateTo: filters.dateTo,
        sort: filters.sort,
      })
      .then((data) => {
        setFestivals(data);
        setLoading(false);
      });
  }, [
    debouncedSearch,
    filters.city,
    filters.genres,
    filters.priceRange,
    filters.dateFrom,
    filters.dateTo,
    filters.sort,
  ]);

  const activeFiltersCount =
    (filters.city !== 'all' ? 1 : 0) +
    filters.genres.length +
    (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 10000 ? 1 : 0) +
    (filters.dateFrom ? 1 : 0) +
    (filters.dateTo ? 1 : 0);

  return (
    <div className="pt-28 pb-20">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-500/30 bg-brand-500/5 text-brand-500 text-xs font-mono uppercase tracking-wider mb-4">
            <LayoutGrid className="w-3.5 h-3.5" />
            Каталог
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Знайди свій <span className="italic font-light text-brand-500">фестиваль</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-xl text-base sm:text-lg">
            {festivals && !loading
              ? `Знайдено ${festivals.length} ${festivals.length === 1 ? 'подію' : festivals.length < 5 ? 'події' : 'подій'} за твоїми критеріями.`
              : 'Шукаємо найкращі події для тебе...'}
          </p>
        </motion.div>

        {/* Search & sort bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8 sticky top-20 z-30 py-3 -mx-4 px-4 sm:mx-0 sm:px-0 bg-background/80 backdrop-blur-md">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={filters.search}
              onChange={(e) => filters.setSearch(e.target.value)}
              placeholder="Пошук за назвою, артистом або містом..."
              className="pl-11 h-12 text-base"
            />
          </div>
          <div className="flex gap-3">
            <Select value={filters.sort} onValueChange={(v) => filters.setSort(v as SortOrder)}>
              <SelectTrigger className="w-full sm:w-[220px] h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="lg"
              className="h-12 lg:hidden relative"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="ml-2">Фільтри</span>
              {activeFiltersCount > 0 && (
                <Badge className="ml-2 h-5 min-w-5 px-1.5 bg-brand-500 text-white border-0">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px,1fr] gap-8 xl:gap-10">
          {/* Desktop filters sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-32 p-6 rounded-2xl border border-border bg-card/40">
              <FiltersPanel />
            </div>
          </aside>

          {/* Festivals grid */}
          <div className="min-w-0">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <FestivalCardSkeleton key={i} />
                ))}
              </div>
            ) : festivals && festivals.length === 0 ? (
              <EmptyState
                title="Нічого не знайдено"
                description="Спробуй змінити фільтри або скинути їх — ми обов'язково знайдемо щось для тебе."
                actionLabel="Скинути фільтри"
                onAction={() => filters.reset()}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {festivals?.map((f, i) => (
                  <FestivalCard key={f.id} festival={f} delay={i * 0.05} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filters dialog */}
      <Dialog open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Фільтри</DialogTitle>
          </DialogHeader>
          <FiltersPanel onClose={() => setMobileFiltersOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
