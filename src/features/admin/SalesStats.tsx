import { useQuery } from 'convex/react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BarChart3, Ticket, Wallet } from 'lucide-react';
import { api } from '@convex/_generated/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { formatCurrency, formatDateShort } from '@/lib/utils';

const axis = { stroke: 'hsl(var(--muted-foreground))', fontSize: 11 };
const tooltip = {
  contentStyle: { background: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: 16 },
  formatter: (v: unknown) => formatCurrency(Number(v)),
};

export function SalesStats() {
  const stats = useQuery(api.orders.stats);
  if (!stats) return <Skeleton className="h-64 rounded-3xl" />;

  const cards = [
    { label: 'Виручка', value: stats.revenue, Icon: Wallet, format: (n: number) => formatCurrency(Math.round(n)) },
    { label: 'Замовлень', value: stats.orders, Icon: BarChart3 },
    { label: 'Квитків', value: stats.tickets, Icon: Ticket },
  ];

  return (
    <div className="space-y-4">
      <dl className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {cards.map(({ label, value, Icon, format }, i) => (
          <div key={label} className={i === 0 ? 'min-w-0 rounded-3xl bg-primary p-5 text-primary-foreground' : 'min-w-0 rounded-3xl border bg-card p-5'}>
            <dt className="flex items-center gap-1.5 text-sm opacity-75"><Icon className="size-4" />{label}</dt>
            <dd className="mt-2 truncate font-display text-3xl font-bold"><NumberTicker value={value} format={format} /></dd>
          </div>
        ))}
      </dl>
      {stats.orders === 0 ? (
        <p className="text-muted-foreground">Продажів ще немає.</p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="min-w-0">
            <CardHeader><CardTitle>Виручка за фестивалями</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={stats.byFestival} layout="vertical" margin={{ left: 0, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" {...axis} />
                  <YAxis type="category" dataKey="name" width={96} {...axis} />
                  <Tooltip {...tooltip} cursor={{ fill: 'hsl(var(--accent))' }} />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card className="min-w-0">
            <CardHeader><CardTitle>Виручка по днях</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={stats.byDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tickFormatter={(d) => formatDateShort(d)} {...axis} />
                  <YAxis {...axis} />
                  <Tooltip {...tooltip} labelFormatter={(d) => formatDateShort(String(d))} />
                  <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
