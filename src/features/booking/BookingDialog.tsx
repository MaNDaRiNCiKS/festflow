import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { ConvexError } from 'convex/values';
import { Calendar, Lock, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@convex/_generated/api';
import { parseSeatId } from '@convex/shared/venue';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAppAuth, useRequireSignIn } from '@/lib/auth';
import { formatDateShort } from '@/lib/utils';
import type { Festival } from '@/types';
import { SeatMap, type SeatState } from './SeatMap';
import { GeneralTickets } from './GeneralTickets';
import { OrderSummary } from './OrderSummary';
import { HolderForm } from './HolderForm';
import { PaymentStep } from './PaymentStep';
import { BookingSuccess } from './BookingSuccess';
import { Stepper } from './Stepper';
import { LeaveBookingGuard } from './LeaveBookingGuard';
import { useCountdown } from './useCountdown';
import type { Holder, OrderLine, Step } from './types';

const errorText = (e: unknown) => (e instanceof ConvexError ? String(e.data) : 'Щось пішло не так, спробуйте ще раз');

interface BookingDialogProps {
  festival: Festival;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookingDialog({ festival, open, onOpenChange }: BookingDialogProps) {
  const auth = useAppAuth();
  const requireSignIn = useRequireSignIn();
  const me = useQuery(api.users.me);
  const taken = useQuery(api.seats.taken, open ? { festivalId: festival.id } : 'skip');
  const hold = useMutation(api.seats.hold);
  const release = useMutation(api.seats.release);
  const checkout = useMutation(api.orders.checkout);

  const [step, setStep] = useState<Step>('seats');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [busySeat, setBusySeat] = useState<string | null>(null);
  const [holder, setHolder] = useState<Holder>({ name: '', email: '', phone: '' });
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!open) return;
    setStep('seats');
    setQuantities({});
    setActiveZone(null);
    setHolder({ name: auth.user?.name ?? '', email: auth.user?.email ?? '', phone: me?.phone ?? '' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const stateById = useMemo(() => new Map(taken?.map((t) => [t.seatId, t]) ?? []), [taken]);
  const mine = useMemo(() => (taken ?? []).filter((t) => t.mine), [taken]);
  const mySeats = useMemo(() => mine.map((t) => t.seatId).sort(), [mine]);
  const countdown = useCountdown(mine.length ? Math.min(...mine.map((t) => t.expiresAt)) : null);

  const seatState = (id: string): SeatState => {
    const t = stateById.get(id);
    return !t ? 'free' : t.mine ? 'mine' : t.status === 'sold' ? 'sold' : 'held';
  };

  const typeById = new Map(festival.ticketTypes.map((t) => [t.id, t]));
  const lines: OrderLine[] = [
    ...festival.ticketTypes
      .filter((t) => !t.seating && (quantities[t.id] ?? 0) > 0)
      .map((t) => ({ key: t.id, label: `${t.name} × ${quantities[t.id]}`, total: t.price * quantities[t.id] })),
    ...mySeats.map((id) => {
      const p = parseSeatId(id)!;
      const t = typeById.get(p.ticketTypeId)!;
      return { key: id, label: `${t.name} · ${p.label}`, total: t.price };
    }),
  ];
  const total = lines.reduce((s, l) => s + l.total, 0);

  const onSeatClick = async (id: string) => {
    if (!requireSignIn()) return;
    setBusySeat(id);
    try {
      if (seatState(id) === 'mine') await release({ festivalId: festival.id, seatId: id });
      else await hold({ festivalId: festival.id, seatId: id });
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusySeat(null);
    }
  };

  const changeQty = (id: string, delta: number) => {
    const t = typeById.get(id)!;
    setQuantities((q) => ({ ...q, [id]: Math.max(0, Math.min(10, t.available, (q[id] ?? 0) + delta)) }));
  };

  const pay = async () => {
    setPaying(true);
    try {
      await new Promise((r) => setTimeout(r, 1200)); // mock payment provider
      await checkout({
        festivalId: festival.id,
        general: Object.entries(quantities).filter(([, q]) => q > 0).map(([ticketTypeId, quantity]) => ({ ticketTypeId, quantity })),
        holder,
      });
      setStep('success');
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setPaying(false);
    }
  };

  // Free held seats whenever the buyer leaves before paying (close button, Esc, or the leave guard).
  const releaseHeld = () => {
    if (step !== 'success' && mySeats.length) void release({ festivalId: festival.id });
  };
  const close = (o: boolean) => {
    if (!o) releaseHeld();
    onOpenChange(o);
  };

  const inProgress = open && step !== 'success' && lines.length > 0;

  return (
      <Dialog open={open} onOpenChange={close}>
        <DialogContent className="max-h-[96dvh] sm:max-w-5xl">
          <DialogHeader>
            <DialogTitle>{step === 'success' ? 'Квитки ваші!' : festival.name}</DialogTitle>
            <DialogDescription className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="flex items-center gap-1.5"><Calendar className="size-3.5 shrink-0" />{formatDateShort(festival.date)} — {formatDateShort(festival.endDate)}</span>
              <span className="flex min-w-0 items-center gap-1.5"><MapPin className="size-3.5 shrink-0" />{festival.venue}, {festival.city}</span>
            </DialogDescription>
          </DialogHeader>

          {step !== 'success' && <Stepper step={step} />}

          {step === 'seats' && (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="min-w-0 space-y-5">
                <SeatMap
                  ticketTypes={festival.ticketTypes}
                  seatState={seatState}
                  onSeatClick={onSeatClick}
                  activeZone={activeZone}
                  onZoneClick={setActiveZone}
                  busySeat={busySeat}
                />
                {!auth.isSignedIn && (
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><Lock className="size-3" /> Щоб обрати місце, увійдіть в акаунт.</p>
                )}
                <GeneralTickets
                  ticketTypes={festival.ticketTypes.filter((t) => !t.seating)}
                  quantities={quantities}
                  activeZone={activeZone}
                  onChange={changeQty}
                />
              </div>
              <OrderSummary lines={lines} total={total} countdown={countdown} onNext={() => requireSignIn() && setStep('details')} />
            </div>
          )}

          {step === 'details' && <HolderForm value={holder} onChange={setHolder} onBack={() => setStep('seats')} onDone={() => setStep('pay')} />}

          {step === 'pay' && (
            <PaymentStep lines={lines} total={total} countdown={countdown} paying={paying} onBack={() => setStep('details')} onPay={pay} />
          )}

          {step === 'success' && <BookingSuccess onClose={() => onOpenChange(false)} />}

          {/* Nested inside the popup so Base UI stacks the confirmation above the booking sheet. */}
          <LeaveBookingGuard active={inProgress} onLeave={releaseHeld} />
        </DialogContent>
      </Dialog>
  );
}
