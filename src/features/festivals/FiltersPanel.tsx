import { useFiltersStore } from '@/store/filtersStore';
import { useFestivals } from '@/lib/festivals';
import { DatePicker } from '@/components/ui/date-picker';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GenreChips } from './GenreChips';
import { formatCurrency } from '@/lib/utils';

function Group({ label, children, aside }: { label: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <fieldset className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <legend className="eyebrow">{label}</legend>
        {aside}
      </div>
      {children}
    </fieldset>
  );
}

export function FiltersPanel() {
  const { city, genres, priceRange, dateFrom, dateTo, setCity, toggleGenre, setPriceRange, setDateFrom, setDateTo, reset } = useFiltersStore();
  const cities = [...new Set((useFestivals() ?? []).map((f) => f.city))].sort();
  const cityItems = [{ label: 'Усі міста', value: 'all' }, ...cities.map((c) => ({ label: c, value: c }))];

  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between gap-2">
        {/* The phone sheet has its own title; this one is for the desktop sidebar. */}
        <h2 className="hidden text-lg font-bold lg:block">Фільтри</h2>
        <Button variant="link" size="sm" className="ml-auto text-muted-foreground" onClick={reset}>
          Скинути все
        </Button>
      </div>

      <Group label="Місто">
        <Select items={cityItems} value={city} onValueChange={(v) => setCity(String(v ?? 'all'))}>
          <SelectTrigger aria-label="Місто">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {cityItems.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Group>

      <Group label="Жанри">
        <GenreChips selected={genres} onToggle={toggleGenre} />
      </Group>

      <Group
        label="Ціна квитка"
        aside={<span className="text-sm font-medium tabular-nums">{formatCurrency(priceRange[0])} – {formatCurrency(priceRange[1])}</span>}
      >
        <Slider
          value={priceRange}
          onValueChange={(v) => Array.isArray(v) && setPriceRange([v[0], v[1]])}
          min={0}
          max={10000}
          step={100}
          thumbLabels={['Мінімальна ціна', 'Максимальна ціна']}
        />
      </Group>

      <Group label="Період">
        {/* One column: each field needs room for the typed date plus two icon buttons. */}
        <div className="grid gap-3">
          <DatePicker label="Від" value={dateFrom} onChange={setDateFrom} max={dateTo} />
          <DatePicker label="До" value={dateTo} onChange={setDateTo} min={dateFrom} />
        </div>
      </Group>
    </div>
  );
}
