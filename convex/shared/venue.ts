// Pure helpers shared by Convex functions and the React app (no Convex imports here).

export type Zone = "general" | "fan" | "vip" | "lounge";

export interface Seating {
  rows: number;
  perRow: number;
}

export interface SeatedTicketType {
  id: string;
  zone: Zone;
  seating?: Seating;
}

export const ROW_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function seatId(ticketTypeId: string, row: number, seat: number): string {
  return `${ticketTypeId}:${ROW_LETTERS[row]}${seat + 1}`;
}

/** "t-vip:B7" -> { ticketTypeId: "t-vip", label: "Ряд B, місце 7" } */
export function parseSeatId(id: string): { ticketTypeId: string; row: string; seat: number; label: string } | null {
  const m = /^(.+):([A-Z])(\d+)$/.exec(id);
  if (!m) return null;
  return { ticketTypeId: m[1], row: m[2], seat: Number(m[3]), label: `Ряд ${m[2]}, місце ${m[3]}` };
}

export function allSeats(t: SeatedTicketType): string[] {
  if (!t.seating) return [];
  const out: string[] = [];
  for (let r = 0; r < t.seating.rows; r++) for (let s = 0; s < t.seating.perRow; s++) out.push(seatId(t.id, r, s));
  return out;
}

export function isValidSeat(types: SeatedTicketType[], id: string): boolean {
  const p = parseSeatId(id);
  const t = p && types.find((x) => x.id === p.ticketTypeId);
  if (!p || !t?.seating) return false;
  return ROW_LETTERS.indexOf(p.row) < t.seating.rows && p.seat >= 1 && p.seat <= t.seating.perRow;
}

export const HOLD_MINUTES = 10;
export const MAX_SEATS_PER_ORDER = 8;

// ---- Personal schedule ----

export interface Slot {
  id: string;
  name: string;
  day?: number;
  stage?: string;
  start?: string; // "HH:MM"
  end?: string;
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  // Sets after midnight belong to the same festival night.
  return (h < 8 ? h + 24 : h) * 60 + m;
};

/** Pairs of picked performances that overlap in time on the same day. */
export function findConflicts(slots: Slot[]): [Slot, Slot][] {
  const timed = slots.filter((s) => s.day && s.start && s.end);
  const out: [Slot, Slot][] = [];
  for (let i = 0; i < timed.length; i++)
    for (let j = i + 1; j < timed.length; j++) {
      const a = timed[i], b = timed[j];
      if (a.day !== b.day) continue;
      if (toMin(a.start!) < toMin(b.end!) && toMin(b.start!) < toMin(a.end!)) out.push([a, b]);
    }
  return out;
}
