import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Star,
  Heart,
  Share2,
  Users,
  Clock,
  Ticket,
  Shield,
  ChevronLeft,
  CheckCircle2,
  Music2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { BookingModal } from '@/components/BookingModal';
import { api } from '@/api/festivals';
import { useUserStore } from '@/store/userStore';
import { cn, formatCurrency, formatDate, formatDateShort, getDaysUntil } from '@/lib/utils';
import type { Festival } from '@/types';
import { toast } from 'sonner';

export default function FestivalDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [festival, setFestival] = useState<Festival | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

  const { toggleFavorite, isFavorite } = useUserStore();
  const fav = festival ? isFavorite(festival.id) : false;

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    window.scrollTo({ top: 0 });
    api.getFestivalBySlug(slug).then((data) => {
      setFestival(data);
      setLoading(false);
    });
  }, [slug]);

  const handleShare = () => {
    if (!festival) return;
    if (navigator.share) {
      navigator.share({ title: festival.name, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Посилання скопійовано');
    }
  };

  if (loading) {
    return (
      <div className="pt-24 pb-20">
        <div className="container space-y-6">
          <Skeleton className="h-[420px] w-full rounded-3xl" />
          <div className="grid lg:grid-cols-[1fr,400px] gap-8">
            <div className="space-y-4">
              <Skeleton className="h-12 w-2/3" />
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-40 w-full" />
            </div>
            <Skeleton className="h-[500px] w-full rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!festival) {
    return (
      <div className="pt-32 pb-20 container text-center">
        <h1 className="font-display text-3xl font-bold mb-2">Фестиваль не знайдено</h1>
        <p className="text-muted-foreground mb-6">Можливо, він уже відбувся або зник з афіші.</p>
        <Button asChild>
          <Link to="/catalog">До каталогу</Link>
        </Button>
      </div>
    );
  }

  const daysUntil = getDaysUntil(festival.date);
  const occupancy = Math.round((festival.attendees / festival.capacity) * 100);

  return (
    <div className="pt-20 pb-20">
      {/* HERO BANNER */}
      <section className="relative">
        <div className="relative h-[55vh] min-h-[460px] max-h-[640px] w-full overflow-hidden">
          <img
            src={festival.banner}
            alt={festival.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />

          {/* back link */}
          <div className="absolute top-6 left-6 z-10">
            <Button asChild variant="glass" size="sm">
              <Link to="/catalog">
                <ChevronLeft className="w-4 h-4" />
                Назад
              </Link>
            </Button>
          </div>

          {/* hero content */}
          <div className="absolute inset-0 flex items-end">
            <div className="container pb-10 lg:pb-14">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
              >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {festival.trending && (
                    <Badge variant="glow" className="gap-1.5">
                      🔥 Trending
                    </Badge>
                  )}
                  {festival.genres.slice(0, 3).map((g) => (
                    <Badge key={g} variant="muted" className="backdrop-blur-md">
                      {g}
                    </Badge>
                  ))}
                </div>

                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight drop-shadow-lg">
                  {festival.name}
                </h1>
                <p className="mt-4 text-white/80 text-base sm:text-lg max-w-xl">{festival.tagline}</p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-white/90">
                  <span className="flex items-center gap-2 text-sm sm:text-base">
                    <Calendar className="w-4 h-4 text-brand-500" />
                    {formatDateShort(festival.date)} — {formatDateShort(festival.endDate)}
                  </span>
                  <span className="flex items-center gap-2 text-sm sm:text-base">
                    <MapPin className="w-4 h-4 text-brand-500" />
                    {festival.venue}, {festival.city}
                  </span>
                  <span className="flex items-center gap-2 text-sm sm:text-base">
                    <Star className="w-4 h-4 fill-brand-500 text-brand-500" />
                    {festival.rating} ({festival.reviewsCount.toLocaleString('uk-UA')})
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="container mt-10 lg:mt-14">
        <div className="grid lg:grid-cols-[1fr,380px] xl:grid-cols-[1fr,420px] gap-8 lg:gap-12">
          {/* LEFT — content */}
          <div className="min-w-0 space-y-14">
            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                { icon: Clock, label: 'До початку', value: daysUntil > 0 ? `${daysUntil} днів` : 'Сьогодні' },
                { icon: Users, label: 'Учасників', value: festival.attendees.toLocaleString('uk-UA') },
                { icon: Ticket, label: 'Заповнено', value: `${occupancy}%` },
                { icon: Shield, label: 'Вік', value: festival.ageRestriction ?? '0+' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl border border-border bg-card/40 p-4">
                  <Icon className="w-4 h-4 text-brand-500 mb-2" />
                  <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    {label}
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold mt-0.5">{value}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="font-display text-3xl font-bold mb-4">Про фестиваль</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {festival.longDescription}
              </p>
            </div>

            {/* Gallery */}
            {festival.gallery && festival.gallery.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-bold mb-6">Галерея</h2>
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-3 border border-border">
                  <img
                    src={festival.gallery[activeImage]}
                    alt={`${festival.name} ${activeImage + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {festival.gallery.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={cn(
                        'relative aspect-square rounded-lg overflow-hidden border-2 transition-all',
                        activeImage === i
                          ? 'border-brand-500 ring-2 ring-brand-500/30'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      )}
                    >
                      <img src={src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Lineup */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-3xl font-bold">Lineup</h2>
                <Badge variant="muted" className="gap-1.5">
                  <Music2 className="w-3 h-3" />
                  {festival.artists.length} артистів
                </Badge>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {festival.artists.map((artist, i) => (
                  <motion.div
                    key={artist.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    className="group relative overflow-hidden rounded-xl aspect-square border border-border"
                  >
                    {artist.image ? (
                      <img
                        src={artist.image}
                        alt={artist.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-brand-500/20 to-brand-700/20 flex items-center justify-center">
                        <Music2 className="w-8 h-8 text-brand-500" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    {artist.role === 'headliner' && (
                      <div className="absolute top-2 right-2">
                        <Badge variant="glow" className="text-[10px] backdrop-blur-md">
                          Headliner
                        </Badge>
                      </div>
                    )}
                    <div className="absolute bottom-0 inset-x-0 p-3 text-white">
                      <div className="font-display font-bold text-sm sm:text-base leading-tight">
                        {artist.name}
                      </div>
                      <div className="text-[10px] uppercase tracking-wider opacity-70 mt-0.5">
                        {artist.role === 'headliner' ? 'хедлайнер' : artist.role === 'main' ? 'основна сцена' : 'спеціальний гість'}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tabs: Tickets / FAQ / Reviews */}
            <Tabs defaultValue="tickets" className="space-y-6">
              <TabsList>
                <TabsTrigger value="tickets">Квитки</TabsTrigger>
                <TabsTrigger value="reviews">Відгуки</TabsTrigger>
                <TabsTrigger value="faq">FAQ</TabsTrigger>
              </TabsList>

              <TabsContent value="tickets" className="space-y-4">
                {festival.ticketTypes.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl border border-border bg-card/40 p-5 sm:p-6 hover:border-brand-500/40 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-display text-xl font-semibold">{t.name}</h3>
                          {t.available < 50 && (
                            <Badge variant="glow" className="text-[10px]">
                              Залишилось мало
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{t.description}</p>
                        <ul className="space-y-1.5">
                          {t.perks.map((perk) => (
                            <li key={perk} className="flex items-center gap-2 text-sm">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                              <span className="text-muted-foreground">{perk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="sm:text-right sm:min-w-[140px]">
                        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                          ціна
                        </div>
                        <div className="font-display text-3xl font-bold text-brand-500">
                          {formatCurrency(t.price)}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {t.available} / {t.total} доступно
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                {festival.reviews.length === 0 ? (
                  <p className="text-muted-foreground">Поки немає відгуків.</p>
                ) : (
                  festival.reviews.map((r) => (
                    <div key={r.id} className="rounded-2xl border border-border bg-card/40 p-5">
                      <div className="flex items-start gap-3">
                        <Avatar>
                          {r.avatar && <AvatarImage src={r.avatar} />}
                          <AvatarFallback className="bg-brand-500/20 text-brand-500">
                            {r.user.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                            <span className="font-semibold">{r.user}</span>
                            <div className="flex items-center gap-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={cn(
                                    'w-3.5 h-3.5',
                                    i < r.rating ? 'fill-brand-500 text-brand-500' : 'text-muted-foreground/30'
                                  )}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground mb-2">{formatDateShort(r.date)}</div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </TabsContent>

              <TabsContent value="faq">
                <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card/40 px-6">
                  {festival.faqs.map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`}>
                      <AccordionTrigger className="font-display text-base font-semibold text-left">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            </Tabs>
          </div>

          {/* RIGHT — sticky sidebar */}
          <aside className="lg:relative">
            <div className="lg:sticky lg:top-28 space-y-4">
              <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-md overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={festival.poster} alt={festival.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
                      Квитки від
                    </div>
                    <div className="font-display text-4xl font-bold text-brand-500">
                      {formatCurrency(festival.minPrice)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      до {formatCurrency(festival.maxPrice)}
                    </div>
                  </div>

                  <Button variant="brand" size="xl" className="w-full" onClick={() => setBookingOpen(true)}>
                    <Ticket className="w-4 h-4" />
                    Купити квиток
                  </Button>

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        toggleFavorite(festival.id);
                        toast.success(fav ? 'Видалено з обраного' : 'Додано до обраного');
                      }}
                    >
                      <Heart className={cn('w-4 h-4', fav && 'fill-brand-500 text-brand-500')} />
                      {fav ? 'В обраному' : 'В обране'}
                    </Button>
                    <Button variant="outline" onClick={handleShare}>
                      <Share2 className="w-4 h-4" />
                      Поділитись
                    </Button>
                  </div>

                  <Separator />

                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-brand-500 mt-0.5" />
                      <div>
                        <div className="text-muted-foreground text-xs">Коли</div>
                        <div className="font-medium">{formatDate(festival.date)}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-brand-500 mt-0.5" />
                      <div>
                        <div className="text-muted-foreground text-xs">Де</div>
                        <div className="font-medium">{festival.venue}</div>
                        <div className="text-xs text-muted-foreground">{festival.city}, {festival.country}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-brand-500 mt-0.5" />
                      <div>
                        <div className="text-muted-foreground text-xs">Організатор</div>
                        <div className="font-medium">{festival.organizer}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <BookingModal festival={festival} open={bookingOpen} onOpenChange={setBookingOpen} />
    </div>
  );
}
