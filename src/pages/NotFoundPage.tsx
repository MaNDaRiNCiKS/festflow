import { Home, Search } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Vinyl } from '@/components/shared/Vinyl';

export default function NotFoundPage() {
  return (
    <div className="container flex min-h-[70dvh] items-center justify-center py-16">
      <div className="max-w-md text-center">
        {/* The "0" is a spinning record: the music stopped on this stage. */}
        <div className="flex items-center justify-center gap-[0.04em] font-display text-8xl font-extrabold leading-none tracking-tight text-primary sm:text-9xl">
          <span aria-hidden="true">4</span>
          <Vinyl />
          <span aria-hidden="true">4</span>
          <span className="sr-only">404</span>
        </div>
        <h1 className="mb-3 mt-6 text-2xl font-bold sm:text-3xl">Сцена опустіла.</h1>
        <p className="mb-8 text-muted-foreground">
          Сторінку, яку ти шукаєш, або скасовано, або вона ніколи не існувала. Повернись на головну — там вечірка триває.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/" size="lg">
            <Home /> На головну
          </ButtonLink>
          <ButtonLink to="/catalog" variant="outline" size="lg">
            <Search /> Шукати у каталозі
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
