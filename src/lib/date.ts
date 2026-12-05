// Calendar dates as local "yyyy-mm-dd" strings (the filters store keeps them in this form).

const pad = (n: number) => String(n).padStart(2, "0");

export const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function fromISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** "2027-07-10" → "10.07.2027" */
export const isoToTyped = (iso: string | null) => (iso ? iso.split("-").reverse().join(".") : "");

/** Keeps only digits and inserts the dots as the user types: "1007202" → "10.07.202". */
export function maskTypedDate(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean).join(".");
}

/**
 * Parses "dd.mm.yyyy". Returns the ISO date when complete and real, `null` when empty,
 * `undefined` while incomplete or invalid (e.g. 31.02.2027).
 */
export function parseTypedDate(text: string): string | null | undefined {
  if (!text.trim()) return null;
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(text);
  if (!m) return undefined;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (y < 1900 || y > 2100) return undefined;
  const date = new Date(y, mo - 1, d);
  return date.getDate() === d && date.getMonth() === mo - 1 ? toISODate(date) : undefined;
}

/** 6×7 grid of days for the month containing `month`, weeks starting on Monday. */
export function monthGrid(month: Date): Date[] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7; // Monday = 0
  return Array.from({ length: 42 }, (_, i) => new Date(first.getFullYear(), first.getMonth(), i - offset + 1));
}
