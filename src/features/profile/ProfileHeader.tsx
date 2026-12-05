import { ShieldCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { formatCurrency, formatDateShort } from "@/lib/utils";

interface ProfileHeaderProps {
  user: { name: string; email: string; avatar?: string; joinedAt?: number };
  isAdmin: boolean;
  ticketsCount: number;
  spent: number;
}

export function ProfileHeader({ user, isAdmin, ticketsCount, spent }: ProfileHeaderProps) {
  return (
    <section className="mb-8 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4">
      <div className="flex min-w-0 items-center gap-4 rounded-3xl bg-primary p-5 text-primary-foreground sm:p-7">
        <Avatar className="size-16 border-2 border-primary-foreground/20 sm:size-20">
          <AvatarImage src={user.avatar} alt="" />
          <AvatarFallback className="bg-primary-foreground/10 font-display text-2xl">{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2 text-xs opacity-75">
            {isAdmin && (
              <Badge variant="outline" size="sm" className="border-primary-foreground/30 text-primary-foreground">
                <ShieldCheck /> Організатор
              </Badge>
            )}
            {user.joinedAt && <span>з {formatDateShort(new Date(user.joinedAt))}</span>}
          </div>
          <h1 className="truncate text-2xl font-bold tracking-tight sm:text-4xl">{user.name}</h1>
          <p className="truncate text-sm opacity-75">{user.email}</p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-3 sm:flex sm:gap-4">
        <div className="flex min-w-0 flex-col justify-between gap-3 rounded-3xl border bg-card p-4 sm:min-w-36 sm:p-5">
          <dt className="text-xs text-muted-foreground">Квитків</dt>
          <dd className="font-display text-3xl font-bold"><NumberTicker value={ticketsCount} /></dd>
        </div>
        <div className="flex min-w-0 flex-col justify-between gap-3 rounded-3xl border bg-card p-4 sm:min-w-44 sm:p-5">
          <dt className="text-xs text-muted-foreground">Витрачено</dt>
          <dd className="whitespace-nowrap font-display text-xl font-bold sm:text-2xl">{formatCurrency(spent)}</dd>
        </div>
      </dl>
    </section>
  );
}
