import { useState } from 'react';
import { useMutation } from 'convex/react';
import { ConvexError } from 'convex/values';
import { QRCodeSVG } from 'qrcode.react';
import { Armchair, Calendar, CheckCircle2, MapPin, QrCode, X } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@convex/_generated/api';
import { parseSeatId } from '@convex/shared/venue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { TicketNotch } from '@/features/festivals/TicketNotch';
import { cn, formatCurrency, formatDateShort } from '@/lib/utils';
import type { Order } from '@/types';

type Ticket = Order['tickets'][number];
const seatLabel = (t: Ticket) => (t.seatId ? parseSeatId(t.seatId)?.label : 'Без місця');

export function OrderCard({ order: o }: { order: Order }) {
  const cancel = useMutation(api.orders.cancel);
  const [qr, setQr] = useState<Ticket | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const cancelled = o.status === 'cancelled';

  const onCancel = async () => {
    setCancelling(true);
    try {
      await cancel({ orderId: o._id });
      toast.success('Замовлення скасовано', { description: 'Повернення коштів — демо.' });
      setConfirming(false);
    } catch (e) {
      toast.error(e instanceof ConvexError ? String(e.data) : 'Не вдалося скасувати');
    } finally {
      setCancelling(false);
    }
  };

  return (
    <article className={cn('overflow-hidden rounded-3xl border bg-card', cancelled && 'opacity-60')} data-testid="order-card">
      <div className="flex gap-4 p-4 sm:p-5">
        <img src={o.festivalPoster} alt="" className="size-20 shrink-0 rounded-2xl object-cover sm:size-24" />
        <div className="min-w-0 flex-1">
          <Badge variant={cancelled ? 'secondary' : 'success'} size="sm" className="mb-2">
            {cancelled ? <X /> : <CheckCircle2 />}
            {cancelled ? 'Скасовано' : 'Оплачено'}
          </Badge>
          <h3 className="text-lg font-bold leading-tight">{o.festivalName}</h3>
          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="size-3" />{formatDateShort(o.festivalDate)}</span>
            <span className="flex items-center gap-1"><MapPin className="size-3" />{o.festivalCity}</span>
          </p>
        </div>
        <div className="shrink-0 text-right">
          <div className="whitespace-nowrap font-display text-lg font-bold">{formatCurrency(o.total)}</div>
          {!cancelled && (
            <Button variant="link" size="sm" className="text-xs text-muted-foreground" onClick={() => setConfirming(true)}>
              Скасувати
            </Button>
          )}
        </div>
      </div>

      <TicketNotch />

      <ul className="grid gap-2 p-4 pt-2 sm:grid-cols-2 sm:p-5 sm:pt-2">
        {o.tickets.map((t) => (
          <li key={t._id}>
            <button
              type="button"
              disabled={cancelled}
              onClick={() => setQr(t)}
              className="flex w-full min-w-0 items-center gap-3 rounded-2xl border p-2.5 text-left outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted"><QrCode className="size-4" /></span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{t.ticketName}</span>
                <span className="block truncate text-xs text-muted-foreground">
                  {seatLabel(t)}
                  {t.checkedInAt && ' · використано'}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={!!qr} onOpenChange={(v) => !v && setQr(null)}>
        <DialogContent className="text-center sm:max-w-sm">
          <DialogHeader className="text-center">
            <DialogTitle>{o.festivalName}</DialogTitle>
            <DialogDescription>{qr?.ticketName} · {qr && seatLabel(qr)}</DialogDescription>
          </DialogHeader>
          {qr && (
            <div className="space-y-3">
              {/* White background keeps the code scannable in dark mode. */}
              <div className="mx-auto w-fit rounded-3xl bg-white p-4"><QRCodeSVG value={qr.code} size={220} level="M" /></div>
              <div className="flex items-center justify-center gap-1.5 text-sm font-medium"><Armchair className="size-4 text-primary" />{qr.holderName}</div>
              <code className="block break-all text-[10px] text-muted-foreground">{qr.code}</code>
              {qr.checkedInAt && <Badge variant="outline" className="mx-auto">Використано {new Date(qr.checkedInAt).toLocaleString('uk-UA')}</Badge>}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Скасувати замовлення?</DialogTitle>
            <DialogDescription>
              {o.festivalName}, {formatCurrency(o.total)}. Місця повернуться в продаж, QR-коди перестануть діяти.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => setConfirming(false)}>Залишити</Button>
            <Button variant="destructive" onClick={onCancel} disabled={cancelling}>Скасувати замовлення</Button>
          </div>
        </DialogContent>
      </Dialog>
    </article>
  );
}
