import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { FestivalGrid } from '@/features/festivals/FestivalGrid';
import { FiltersPanel } from '@/features/festivals/FiltersPanel';
import { filterFestivals, useFestivals } from '@/lib/festivals';
import { useFiltersStore } from '@/store/filtersStore';
import { useDebounce } from '@/hooks/useDebounce';
import { plural } from '@/lib/utils';
import type { Genre, SortOrder } from '@/types';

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
  const all = useFestivals();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [params] = useSearchParams();
  const { setSearch } = filters;

  // Search and genre links arrive as ?q= and ?genre=
  useEffect(() => {
    const q = params.get('q');
    if (q) setSearch(q);
    const genre = params.get('genre');
    if (genre) useFiltersStore.setState({ genres: [genre as Genre] });
  }, [params, setSearch]);

  const festivals = useMemo(
    () =>
      all &&
      filterFestivals(all, {
        search: debouncedSearch,
        city: filters.city,
        genres: filters.genres,
        priceRange: filters.priceRange,
        dateFrom: filters.dateFrom,
        dateTo: filters.dateTo,
        sort: filters.sort,
      }),
    [all, debouncedSearch, filters.city, filters.genres, filters.priceRange, filters.dateFrom, filters.dateTo, filters.sort]
  );

  const activeFilters =
    (filters.city !== 'all' ? 1 : 0) +
    filters.genres.length +
    (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 10000 ? 1 : 0) +
    (filters.dateFrom ? 1 : 0) +
    (filters.dateTo ? 1 : 0);
  const countLabel = festivals ? plural(festivals.length, 'подію', 'події', 'подій') : '';

  return (
    <div className="container pt-6 sm:pt-10">
      <PageHeader eyebrow="Каталог" title="Знайди свій фестиваль">
        <p aria-live="polite">{festivals ? `Знайдено ${countLabel}` : 'Шукаємо найкращі події…'}</p>
      </PageHeader>

      {/* Sticky toolbar: sits under the phone header, at the top on desktop. */}
      <div className="sticky top-16 z-30 -mx-4 mb-6 flex flex-col gap-2 bg-background/95 px-4 py-3 backdrop-blur-md sm:flex-row sm:gap-3 lg:top-0 lg:mx-0 lg:px-0">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            aria-label="Пошук фестивалів"
            value={filters.search}
            onChange={(e) => filters.setSearch(e.target.value)}
            placeholder="Назва, артист або місто"
            className="rounded-full pl-11"
          />
        </div>
        <div className="flex gap-2 sm:gap-3">
          <Select items={SORT_OPTIONS} value={filters.sort} onValueChange={(v) => v && filters.setSort(v as SortOrder)}>
            <SelectTrigger aria-label="Сортування" className="flex-1 rounded-full sm:w-56 sm:flex-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" className="xl:hidden" onClick={() => setSheetOpen(true)}>
            <SlidersHorizontal />
            Фільтри
            {activeFilters > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
                {activeFilters}
              </span>
            )}
          </Button>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="hidden xl:block">
          <div className="sticky top-24 rounded-3xl border bg-card p-6">
            <FiltersPanel />
          </div>
        </aside>

        <div className="min-w-0">
          {festivals && festivals.length === 0 ? (
            <EmptyState
              title="Нічого не знайдено"
              description="Спробуй змінити фільтри або скинути їх — ми обов'язково знайдемо щось для тебе."
              actionLabel="Скинути фільтри"
              onAction={() => filters.reset()}
            />
          ) : (
            <FestivalGrid festivals={festivals} />
          )}
        </div>
      </div>

      <Dialog open={sheetOpen} onOpenChange={setSheetOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Фільтри</DialogTitle>
          </DialogHeader>
          <FiltersPanel />
          <Button size="lg" className="w-full shrink-0" onClick={() => setSheetOpen(false)}>
            Показати {countLabel}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
