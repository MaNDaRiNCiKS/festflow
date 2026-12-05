import { useState } from 'react';
import { useMutation } from 'convex/react';
import { CalendarPlus } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@convex/_generated/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { GenreChips } from '@/features/festivals/GenreChips';
import type { Genre } from '@/types';
import { errorText } from './errorText';

function Field({ name, label, className, ...props }: { name: string; label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className ? `space-y-2 ${className}` : 'space-y-2'}>
      <Label htmlFor={`c-${name}`}>{label}</Label>
      <Input id={`c-${name}`} name={name} required {...props} />
    </div>
  );
}

export function CreateFestivalDialog() {
  const create = useMutation(api.festivals.create);
  const [open, setOpen] = useState(false);
  const [genres, setGenres] = useState<Genre[]>(['rock']);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const list = (s: string) => s.split(',').map((x) => x.trim()).filter(Boolean);
    try {
      await create({
        slug: d.slug, name: d.name, tagline: d.tagline, description: d.description, city: d.city, venue: d.venue, country: d.country,
        date: d.date, endDate: d.endDate, genres, organizer: d.organizer, photo: Math.floor(Math.random() * 19),
        prices: [d.p1, d.p2, d.p3, d.p4].map(Number), headliners: list(d.headliners), main: list(d.main),
      });
      toast.success('Фестиваль створено');
      setOpen(false);
    } catch (err) {
      toast.error(errorText(err));
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="w-full sm:w-auto" />}>
        <CalendarPlus />Новий фестиваль
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader><DialogTitle>Новий фестиваль</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field name="name" label="Назва" />
          <Field name="slug" label="Slug (url)" pattern="[a-z0-9-]+" placeholder="my-fest-2027" />
          <Field name="tagline" label="Слоган" />
          <Field name="organizer" label="Організатор" />
          <Field name="description" label="Опис" className="sm:col-span-2" />
          <Field name="city" label="Місто" />
          <Field name="venue" label="Локація" />
          <Field name="country" label="Країна" defaultValue="Україна" className="sm:col-span-2" />
          <Field name="date" label="Початок" type="date" />
          <Field name="endDate" label="Кінець" type="date" />
          <Field name="p1" label="Day Pass, ₴" type="number" min={1} inputMode="numeric" />
          <Field name="p2" label="Fan Zone, ₴" type="number" min={1} inputMode="numeric" />
          <Field name="p3" label="VIP-місце, ₴" type="number" min={1} inputMode="numeric" />
          <Field name="p4" label="Lounge-місце, ₴" type="number" min={1} inputMode="numeric" />
          <Field name="headliners" label="Хедлайнери (через кому)" />
          <Field name="main" label="Основна сцена (через кому)" required={false} />
          <fieldset className="space-y-2 sm:col-span-2">
            <legend className="mb-2 text-sm font-medium">Жанри</legend>
            <GenreChips selected={genres} onToggle={(g) => setGenres((s) => (s.includes(g) ? s.filter((x) => x !== g) : [...s, g]))} />
          </fieldset>
          <Button type="submit" size="lg" className="sm:col-span-2">Створити</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
