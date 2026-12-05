import { ROW_LETTERS, seatId } from "@convex/shared/venue";
import { cn, formatCurrency } from "@/lib/utils";
import type { TicketType } from "@/types";

export type SeatState = "free" | "mine" | "held" | "sold";

interface SeatMapProps {
  ticketTypes: TicketType[];
  seatState: (id: string) => SeatState;
  onSeatClick: (id: string) => void;
  activeZone: string | null;
  onZoneClick: (ticketTypeId: string) => void;
  busySeat?: string | null;
}

// Fixed venue layout (viewBox 400x360): stage on top, standing zones in front,
// lounge tables bottom-left, VIP tribune bottom-right. Seat blocks start well below
// the General zone so their captions never touch it.
const W = 400;
const H = 360;
const SEAT = 13;
const SEATS_TOP = 284;

const SEAT_CLASS: Record<SeatState, string> = {
  free: "fill-foreground/75 hover:fill-foreground cursor-pointer",
  mine: "fill-primary cursor-pointer",
  held: "fill-warning/70 cursor-not-allowed",
  sold: "fill-foreground/15 cursor-not-allowed",
};

const LEGEND: [string, string][] = [
  ["bg-foreground/75", "Вільне"],
  ["bg-primary", "Ваш вибір"],
  ["bg-warning/70", "Хтось обирає"],
  ["bg-foreground/15", "Продано"],
];

export function SeatMap({ ticketTypes, seatState, onSeatClick, activeZone, onZoneClick, busySeat }: SeatMapProps) {
  const byZone = (z: TicketType["zone"]) => ticketTypes.find((t) => t.zone === z);

  const zoneRect = (t: TicketType | undefined, x: number, y: number, w: number, h: number, label: string) =>
    t && (
      <g
        role="button"
        tabIndex={0}
        aria-label={`${t.name}, ${formatCurrency(t.price)}, залишилось ${t.available}`}
        aria-pressed={activeZone === t.id}
        data-testid={`zone-${t.zone}`}
        onClick={() => onZoneClick(t.id)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onZoneClick(t.id))}
        className="group cursor-pointer outline-none"
      >
        <rect
          x={x} y={y} width={w} height={h} rx={18}
          className={cn(
            "stroke-[1.5] transition-colors",
            activeZone === t.id
              ? "fill-primary/25 stroke-primary"
              : "fill-primary/[0.07] stroke-primary/35 group-hover:fill-primary/15 group-focus-visible:stroke-primary"
          )}
        />
        <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" className="fill-foreground text-[13px] font-semibold">{label}</text>
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          {formatCurrency(t.price)} · {t.available > 0 ? `${t.available} залишилось` : "розпродано"}
        </text>
      </g>
    );

  const seatBlock = (t: TicketType | undefined, x0: number, label: string) => {
    if (!t?.seating) return null;
    const { rows, perRow } = t.seating;
    return (
      <g>
        <text x={x0 + (perRow * SEAT) / 2} y={SEATS_TOP - 12} textAnchor="middle" className="fill-foreground text-[11px] font-semibold">
          {label} · {formatCurrency(t.price)}
        </text>
        {Array.from({ length: rows }, (_, r) => (
          <g key={r}>
            <text x={x0 - 8} y={SEATS_TOP + r * SEAT + 8.5} textAnchor="middle" className="fill-muted-foreground font-mono text-[8px]">
              {ROW_LETTERS[r]}
            </text>
            {Array.from({ length: perRow }, (_, s) => {
              const id = seatId(t.id, r, s);
              const state = seatState(id);
              const disabled = state === "held" || state === "sold";
              return (
                <rect
                  key={id}
                  x={x0 + s * SEAT} y={SEATS_TOP + r * SEAT} width={SEAT - 3} height={SEAT - 3} rx={3}
                  role="checkbox"
                  aria-checked={state === "mine"}
                  aria-disabled={disabled}
                  aria-label={`${t.name}, ряд ${ROW_LETTERS[r]}, місце ${s + 1}${disabled ? ", зайнято" : ""}`}
                  data-seat={id}
                  data-state={state}
                  tabIndex={disabled ? -1 : 0}
                  onClick={() => !disabled && onSeatClick(id)}
                  onKeyDown={(e) => !disabled && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSeatClick(id))}
                  className={cn(
                    "outline-none transition-colors focus-visible:stroke-ring focus-visible:stroke-2",
                    SEAT_CLASS[state],
                    busySeat === id && "animate-pulse"
                  )}
                />
              );
            })}
          </g>
        ))}
      </g>
    );
  };

  return (
    <div className="space-y-3">
      {/* Wide enough to tap on phones: scroll sideways instead of shrinking seats. */}
      <div className="scrollbar-hidden -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[600px] select-none sm:min-w-0" role="group" aria-label="Схема майданчика">
          <rect x={100} y={10} width={200} height={30} rx={15} className="fill-foreground" />
          <text x={W / 2} y={29.5} textAnchor="middle" className="fill-background text-[11px] font-bold tracking-[0.35em]">СЦЕНА</text>

          {zoneRect(byZone("fan"), 100, 58, 200, 74, "Fan Zone")}
          {zoneRect(byZone("general"), 60, 148, 280, 84, "General")}

          {seatBlock(byZone("lounge"), 24, "Lounge")}
          {seatBlock(byZone("vip"), 228, "VIP Tribune")}
        </svg>
      </div>

      <p className="text-xs text-muted-foreground sm:hidden">Гортайте схему вбік, щоб побачити VIP-трибуну →</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        {LEGEND.map(([c, l]) => (
          <li key={l} className="flex items-center gap-1.5">
            <span className={cn("size-3 rounded-[3px]", c)} aria-hidden="true" />
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}
