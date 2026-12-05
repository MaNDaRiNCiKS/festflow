import { Clock, Shield, Ticket, Users } from "lucide-react";
import { getDaysUntil, plural } from "@/lib/utils";
import type { Festival } from "@/types";

export function FestivalStats({ festival, isOver }: { festival: Festival; isOver: boolean }) {
  const daysUntil = getDaysUntil(festival.date);
  const total = festival.ticketTypes.reduce((s, t) => s + t.total, 0);
  const sold = Math.round((1 - festival.ticketTypes.reduce((s, t) => s + t.available, 0) / total) * 100);

  const stats = [
    { Icon: Clock, label: "До початку", value: isOver ? "Завершено" : daysUntil > 0 ? plural(daysUntil, "день", "дні", "днів") : "Вже триває" },
    { Icon: Users, label: "Учасників", value: festival.attendees.toLocaleString("uk-UA") },
    { Icon: Ticket, label: "Продано", value: `${sold}%` },
    { Icon: Shield, label: "Вік", value: festival.ageRestriction ?? "0+" },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map(({ Icon, label, value }) => (
        <div key={label} className="min-w-0 rounded-3xl border bg-card p-4">
          <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Icon className="size-3.5 shrink-0" aria-hidden="true" />
            {label}
          </dt>
          <dd className="mt-2 font-display text-xl font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
