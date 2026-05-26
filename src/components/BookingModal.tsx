import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Ticket as TicketIcon,
  User,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { api } from '@/api/festivals';
import { useUserStore } from '@/store/userStore';
import { cn, formatCurrency, formatDateShort } from '@/lib/utils';
import type { Festival, TicketType, BookingItem } from '@/types';
import { toast } from 'sonner';

type Step = 'tickets' | 'details' | 'success';

interface BookingModalProps {
  festival: Festival;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookingModal({ festival, open, onOpenChange }: BookingModalProps) {
  const { user, addBooking } = useUserStore();
  const [step, setStep] = useState<Step>('tickets');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setStep('tickets');
      setQuantities({});
      setForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        phone: user?.phone ?? '',
      });
      setErrors({});
      setBookingId(null);
    }
  }, [open, user]);

  const items: BookingItem[] = festival.ticketTypes
    .filter((t) => (quantities[t.id] ?? 0) > 0)
    .map((t) => ({
      ticketTypeId: t.id,
      ticketName: t.name,
      quantity: quantities[t.id],
      pricePerTicket: t.price,
      total: t.price * quantities[t.id],
    }));

  const total = items.reduce((sum, i) => sum + i.total, 0);
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

  const setQty = (ticket: TicketType, delta: number) => {
    setQuantities((q) => {
      const current = q[ticket.id] ?? 0;
      const next = Math.max(0, Math.min(10, current + delta));
      return { ...q, [ticket.id]: next };
    });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim() || form.name.length < 2) e.name = "Введіть повне ім'я";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Невалідний email';
    if (!/^\+?\d[\d\s-()]{8,}$/.test(form.phone)) e.phone = 'Невалідний номер телефону';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleConfirm = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      const booking = await api.createBooking({
        festivalId: festival.id,
        festivalName: festival.name,
        festivalPoster: festival.poster,
        festivalDate: festival.date,
        festivalCity: festival.city,
        items,
        total,
      });
      addBooking(booking);
      setBookingId(booking.id);
      setStep('success');
      toast.success('Бронювання підтверджено! 🎉');
    } catch {
      toast.error('Не вдалося оформити бронювання. Спробуйте ще раз.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TicketIcon className="w-5 h-5 text-brand-500" />
            {step === 'success' ? 'Готово!' : 'Оформлення квитка'}
          </DialogTitle>
        </DialogHeader>

        {/* Festival summary */}
        {step !== 'success' && (
          <div className="flex gap-3 p-3 rounded-xl bg-card/60 border border-border">
            <img src={festival.poster} alt="" className="w-16 h-16 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <h3 className="font-display font-semibold truncate">{festival.name}</h3>
              <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatDateShort(festival.date)}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {festival.city}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Stepper */}
        {step !== 'success' && (
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider">
            <div className={cn('flex items-center gap-1.5', step === 'tickets' ? 'text-brand-500' : 'text-muted-foreground')}>
              <span className={cn('w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold', step === 'tickets' ? 'bg-brand-500 text-white' : 'bg-card border border-border')}>
                1
              </span>
              Квитки
            </div>
            <div className="flex-1 h-px bg-border" />
            <div className={cn('flex items-center gap-1.5', step === 'details' ? 'text-brand-500' : 'text-muted-foreground')}>
              <span className={cn('w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold', step === 'details' ? 'bg-brand-500 text-white' : 'bg-card border border-border')}>
                2
              </span>
              Дані
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* STEP 1: tickets */}
          {step === 'tickets' && (
            <motion.div
              key="tickets"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              {festival.ticketTypes.map((t) => {
                const qty = quantities[t.id] ?? 0;
                return (
                  <div
                    key={t.id}
                    className={cn(
                      'rounded-xl border p-4 transition-colors',
                      qty > 0 ? 'border-brand-500/50 bg-brand-500/[0.03]' : 'border-border bg-card/40'
                    )}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-semibold">{t.name}</h4>
                          {t.available < 50 && (
                            <Badge variant="glow" className="text-[10px]">
                              {t.available} лишилось
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{t.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-display font-bold text-brand-500">{formatCurrency(t.price)}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 mt-3 pt-3 border-t border-border/50">
                      <div className="flex flex-wrap gap-1.5">
                        {t.perks.slice(0, 2).map((p) => (
                          <span key={p} className="text-[10px] text-muted-foreground">
                            ✓ {p}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setQty(t, -1)}
                          disabled={qty === 0}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center font-mono font-semibold">{qty}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setQty(t, 1)}
                          disabled={qty >= 10}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Total */}
              <div className="rounded-xl bg-gradient-to-br from-brand-500/10 to-brand-700/5 border border-brand-500/20 p-4 mt-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">Усього квитків</span>
                  <span className="font-semibold">{totalQty}</span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-sm text-muted-foreground">До сплати</span>
                  <span className="font-display text-3xl font-bold text-brand-500">{formatCurrency(total)}</span>
                </div>
              </div>

              <Button
                variant="brand"
                size="lg"
                className="w-full"
                disabled={totalQty === 0}
                onClick={() => setStep('details')}
              >
                Продовжити
              </Button>
            </motion.div>
          )}

          {/* STEP 2: details */}
          {step === 'details' && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="space-y-3">
                <div>
                  <Label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    <User className="w-3 h-3 inline mr-1" />
                    Повне ім'я
                  </Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Олена Шевченко"
                    className={cn('mt-1.5', errors.name && 'border-red-500')}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <Label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    <Mail className="w-3 h-3 inline mr-1" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={cn('mt-1.5', errors.email && 'border-red-500')}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
                <div>
                  <Label htmlFor="phone" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    <Phone className="w-3 h-3 inline mr-1" />
                    Телефон
                  </Label>
                  <Input
                    id="phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+380 50 000 0000"
                    className={cn('mt-1.5', errors.phone && 'border-red-500')}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <Separator />

              {/* Summary */}
              <div className="rounded-xl bg-card/60 border border-border p-4 space-y-2">
                {items.map((i) => (
                  <div key={i.ticketTypeId} className="flex items-center justify-between text-sm">
                    <span>
                      {i.ticketName} <span className="text-muted-foreground">×{i.quantity}</span>
                    </span>
                    <span className="font-mono">{formatCurrency(i.total)}</span>
                  </div>
                ))}
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">До сплати</span>
                  <span className="font-display text-2xl font-bold text-brand-500">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="lg" onClick={() => setStep('tickets')} disabled={submitting}>
                  Назад
                </Button>
                <Button variant="brand" size="lg" onClick={handleConfirm} disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Оформлюємо...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      Підтвердити
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: success */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-center py-8 space-y-5"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1, type: 'spring' }}
                className="inline-flex w-20 h-20 rounded-full bg-brand-500/15 border-2 border-brand-500/30 items-center justify-center"
              >
                <CheckCircle2 className="w-10 h-10 text-brand-500" />
              </motion.div>
              <div>
                <h3 className="font-display text-2xl font-bold mb-2">Квитки заброньовано!</h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  Підтвердження надіслано на <span className="text-foreground font-medium">{form.email}</span>. Зустрінемось на фестивалі! 🎉
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-mono">
                <Sparkles className="w-3 h-3 text-brand-500" />
                ID: {bookingId}
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Закрити
                </Button>
                <Button variant="brand" asChild>
                  <a href="/profile">До моїх квитків</a>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
