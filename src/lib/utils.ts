import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "UAH"): string {
  return new Intl.NumberFormat("uk-UA", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date, locale = "uk-UA"): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatDateShort(date: string | Date, locale = "uk-UA"): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
  }).format(d);
}

export function getDaysUntil(date: string | Date): number {
  const target = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const ukPlural = new Intl.PluralRules("uk-UA");
/** plural(5, "день", "дні", "днів") -> "5 днів" */
export function plural(n: number, one: string, few: string, many: string): string {
  const r = ukPlural.select(n);
  return `${n} ${r === "one" ? one : r === "few" ? few : many}`;
}

/**
 * Base UI `className` may be a string or a function of the part's state.
 * Prepends our classes in both cases.
 */
export function withBase<S>(base: string, className?: string | ((state: S) => string | undefined)) {
  return typeof className === "function" ? (state: S) => cn(base, className(state)) : cn(base, className);
}
