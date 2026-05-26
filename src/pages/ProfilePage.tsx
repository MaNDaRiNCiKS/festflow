import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  User as UserIcon,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Ticket as TicketIcon,
  Heart,
  Settings as SettingsIcon,
  LogOut,
  Edit3,
  Sparkles,
  Sun,
  Moon,
  Trash2,
  CheckCircle2,
  X,
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { FestivalCard, FestivalCardSkeleton } from '@/components/FestivalCard';
import { EmptyState } from '@/components/EmptyState';
import { api } from '@/api/festivals';
import { useUserStore } from '@/store/userStore';
import { useThemeStore } from '@/store/themeStore';
import { cn, formatCurrency, formatDate, formatDateShort } from '@/lib/utils';
import type { Festival } from '@/types';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { user, favorites, bookings, updateUser, cancelBooking, toggleFavorite } = useUserStore();
  const { theme, setTheme } = useThemeStore();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user);
  const [favoriteFestivals, setFavoriteFestivals] = useState<Festival[] | null>(null);

  useEffect(() => {
    setForm(user);
  }, [user]);

  useEffect(() => {
    api.getFestivals({}).then((all) => {
      setFavoriteFestivals(all.filter((f) => favorites.includes(f.id)));
    });
  }, [favorites]);

  const handleSave = () => {
    updateUser(form);
    setEditing(false);
    toast.success('Профіль оновлено');
  };

  const handleCancelBooking = (id: string) => {
    cancelBooking(id);
    toast.success('Бронювання скасовано');
  };

  const activeBookings = bookings.filter((b) => b.status !== 'cancelled');
  const totalSpent = bookings
    .filter((b) => b.status === 'confirmed')
    .reduce((sum, b) => sum + b.total, 0);

  return (
    <div className="pt-28 pb-20">
      <div className="container max-w-6xl">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-card/40 p-6 sm:p-8 mb-8"
        >
          {/* decorative bg */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <Avatar className="w-24 h-24 sm:w-28 sm:h-28 border-2 border-brand-500/40 ring-4 ring-brand-500/10">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="bg-brand-500/20 text-brand-500 font-display text-3xl">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="muted" className="text-[10px]">
                  <Sparkles className="w-3 h-3" /> Premium
                </Badge>
                <span className="text-xs text-muted-foreground font-mono">
                  з {formatDateShort(user.joinedAt)}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                {user.name}
              </h1>
              <p className="text-muted-foreground mt-1">{user.email}</p>
              {user.bio && (
                <p className="text-sm text-muted-foreground mt-2 max-w-xl">{user.bio}</p>
              )}
            </div>

            <div className="flex sm:flex-col gap-3 w-full sm:w-auto">
              <div className="flex-1 sm:flex-none text-center sm:text-right">
                <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Заброньовано
                </div>
                <div className="font-display text-2xl font-bold">{activeBookings.length}</div>
              </div>
              <div className="flex-1 sm:flex-none text-center sm:text-right">
                <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Витрачено
                </div>
                <div className="font-display text-2xl font-bold text-brand-500">{formatCurrency(totalSpent)}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="bookings">
          <TabsList className="mb-8 w-full sm:w-auto overflow-x-auto">
            <TabsTrigger value="bookings" className="gap-1.5">
              <TicketIcon className="w-3.5 h-3.5" />
              Квитки
            </TabsTrigger>
            <TabsTrigger value="favorites" className="gap-1.5">
              <Heart className="w-3.5 h-3.5" />
              Обране {favorites.length > 0 && `(${favorites.length})`}
            </TabsTrigger>
            <TabsTrigger value="info" className="gap-1.5">
              <UserIcon className="w-3.5 h-3.5" />
              Інформація
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-1.5">
              <SettingsIcon className="w-3.5 h-3.5" />
              Налаштування
            </TabsTrigger>
          </TabsList>

          {/* BOOKINGS */}
          <TabsContent value="bookings" className="space-y-4">
            {bookings.length === 0 ? (
              <EmptyState
                icon={TicketIcon}
                title="Жодного бронювання"
                description="Знайди свій перший фестиваль у нашому каталозі."
                actionLabel="До каталогу"
                onAction={() => (window.location.href = '/catalog')}
              />
            ) : (
              bookings.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className={cn(
                    'rounded-2xl border bg-card/40 overflow-hidden flex flex-col sm:flex-row gap-4',
                    b.status === 'cancelled' ? 'border-border opacity-60' : 'border-border hover:border-brand-500/40'
                  )}
                >
                  <img
                    src={b.festivalPoster}
                    alt=""
                    className="w-full sm:w-40 h-40 sm:h-auto object-cover"
                  />
                  <div className="flex-1 p-5 flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <Badge
                          variant={b.status === 'confirmed' ? 'glow' : b.status === 'cancelled' ? 'outline' : 'muted'}
                          className="text-[10px]"
                        >
                          {b.status === 'confirmed' && <CheckCircle2 className="w-3 h-3" />}
                          {b.status === 'cancelled' && <X className="w-3 h-3" />}
                          {b.status === 'confirmed' ? 'Підтверджено' : b.status === 'cancelled' ? 'Скасовано' : 'В обробці'}
                        </Badge>
                        <span className="text-[10px] font-mono text-muted-foreground">
                          {b.id}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-semibold leading-tight">{b.festivalName}</h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {formatDateShort(b.festivalDate)}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {b.festivalCity}
                        </span>
                      </div>
                      <div className="mt-3 space-y-0.5">
                        {b.items.map((i) => (
                          <div key={i.ticketTypeId} className="text-sm">
                            <span className="text-muted-foreground">{i.ticketName}</span>{' '}
                            <span className="font-mono">×{i.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="sm:text-right sm:min-w-[140px] flex sm:flex-col items-center sm:items-end justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                          Сума
                        </div>
                        <div className="font-display text-xl font-bold text-brand-500">
                          {formatCurrency(b.total)}
                        </div>
                      </div>
                      {b.status === 'confirmed' && (
                        <Button variant="ghost" size="sm" onClick={() => handleCancelBooking(b.id)} className="text-xs">
                          Скасувати
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </TabsContent>

          {/* FAVORITES */}
          <TabsContent value="favorites">
            {favorites.length === 0 ? (
              <EmptyState
                icon={Heart}
                title="Обране порожнє"
                description="Тицьніть ❤️ на будь-якому фестивалі, щоб додати його сюди."
                actionLabel="До каталогу"
                onAction={() => (window.location.href = '/catalog')}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {!favoriteFestivals
                  ? Array.from({ length: favorites.length }).map((_, i) => <FestivalCardSkeleton key={i} />)
                  : favoriteFestivals.map((f, i) => <FestivalCard key={f.id} festival={f} delay={i * 0.05} />)}
              </div>
            )}
          </TabsContent>

          {/* INFO / EDIT */}
          <TabsContent value="info">
            <div className="rounded-2xl border border-border bg-card/40 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-2xl font-semibold">Особиста інформація</h2>
                {!editing ? (
                  <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
                    <Edit3 className="w-3.5 h-3.5" />
                    Редагувати
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setForm(user);
                        setEditing(false);
                      }}
                    >
                      Скасувати
                    </Button>
                    <Button variant="brand" size="sm" onClick={handleSave}>
                      Зберегти
                    </Button>
                  </div>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { key: 'name', label: "Повне ім'я", icon: UserIcon, type: 'text' },
                  { key: 'email', label: 'Email', icon: Mail, type: 'email' },
                  { key: 'phone', label: 'Телефон', icon: Phone, type: 'tel' },
                  { key: 'city', label: 'Місто', icon: MapPin, type: 'text' },
                ].map(({ key, label, icon: Icon, type }) => (
                  <div key={key}>
                    <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                      <Icon className="w-3 h-3 inline mr-1" />
                      {label}
                    </Label>
                    {editing ? (
                      <Input
                        type={type}
                        value={(form[key as keyof typeof form] as string) ?? ''}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        className="mt-1.5"
                      />
                    ) : (
                      <div className="mt-1.5 px-3 py-2 rounded-lg bg-background/40 border border-border/40 text-sm">
                        {(user[key as keyof typeof user] as string) ?? '—'}
                      </div>
                    )}
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Про себе
                  </Label>
                  {editing ? (
                    <Textarea
                      value={form.bio ?? ''}
                      onChange={(e) => setForm({ ...form, bio: e.target.value })}
                      rows={3}
                      className="mt-1.5"
                    />
                  ) : (
                    <div className="mt-1.5 px-3 py-2 rounded-lg bg-background/40 border border-border/40 text-sm min-h-[64px]">
                      {user.bio ?? '—'}
                    </div>
                  )}
                </div>
              </div>

              <Separator className="my-6" />

              <div className="text-sm">
                <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
                  Дата реєстрації
                </div>
                <div>{formatDate(user.joinedAt)}</div>
              </div>
            </div>
          </TabsContent>

          {/* SETTINGS */}
          <TabsContent value="settings" className="space-y-4">
            <div className="rounded-2xl border border-border bg-card/40 p-6">
              <h3 className="font-display text-lg font-semibold mb-1">Тема оформлення</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Обери, як FestFlow має виглядати для тебе.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setTheme('light')}
                  className={cn(
                    'p-4 rounded-xl border-2 text-left transition-all',
                    theme === 'light'
                      ? 'border-brand-500 bg-brand-500/5'
                      : 'border-border hover:border-brand-500/40'
                  )}
                >
                  <Sun className="w-5 h-5 mb-2 text-brand-500" />
                  <div className="font-semibold">Світла</div>
                  <div className="text-xs text-muted-foreground">Класична, для денного перегляду</div>
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={cn(
                    'p-4 rounded-xl border-2 text-left transition-all',
                    theme === 'dark'
                      ? 'border-brand-500 bg-brand-500/5'
                      : 'border-border hover:border-brand-500/40'
                  )}
                >
                  <Moon className="w-5 h-5 mb-2 text-brand-500" />
                  <div className="font-semibold">Темна</div>
                  <div className="text-xs text-muted-foreground">Кінематографічна, для нічних сесій</div>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card/40 p-6">
              <h3 className="font-display text-lg font-semibold mb-1">Сповіщення</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Демо: тут можна керувати email-розсилкою, push-сповіщеннями та сповіщеннями про знижки.
              </p>
              <div className="space-y-2">
                {['Нові фестивалі', 'Знижки на квитки', 'Нагадування', 'Новини'].map((label) => (
                  <label key={label} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-brand-500 w-4 h-4" />
                    <span className="text-sm">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-red-500/30 bg-red-500/[0.03] p-6">
              <h3 className="font-display text-lg font-semibold mb-1 text-red-500">Небезпечна зона</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Дії, які не можна відмінити.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => toast.info('Сесію завершено (демо)')}>
                  <LogOut className="w-4 h-4" />
                  Вийти
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => toast.error('Видалення акаунта недоступне в демо-режимі')}
                >
                  <Trash2 className="w-4 h-4" />
                  Видалити акаунт
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
