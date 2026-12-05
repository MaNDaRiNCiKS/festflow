import { useState } from 'react';
import { useQuery } from 'convex/react';
import { useParams } from 'react-router-dom';
import { api } from '@convex/_generated/api';
import { ButtonLink } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BackLink } from '@/components/shared/BackLink';
import { BookingDialog } from '@/features/booking/BookingDialog';
import { FestivalHeader } from '@/features/festival-detail/FestivalHeader';
import { FestivalStats } from '@/features/festival-detail/FestivalStats';
import { FestivalGallery } from '@/features/festival-detail/FestivalGallery';
import { Lineup } from '@/features/festival-detail/Lineup';
import { TicketTypesList } from '@/features/festival-detail/TicketTypesList';
import { ReviewsList } from '@/features/festival-detail/ReviewsList';
import { ScheduleBuilder } from '@/features/festival-detail/ScheduleBuilder';
import { PurchaseCard } from '@/features/festival-detail/PurchaseCard';
import { MobileBuyBar } from '@/features/festival-detail/MobileBuyBar';
import { Section } from '@/features/festival-detail/Section';
import { plural } from '@/lib/utils';

export default function FestivalDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const festival = useQuery(api.festivals.bySlug, slug ? { slug } : 'skip');
  const [bookingOpen, setBookingOpen] = useState(false);

  if (festival === undefined) return <DetailSkeleton />;
  if (!festival)
    return (
      <div className="container py-20 text-center">
        <h1 className="mb-2 text-3xl font-bold">Фестиваль не знайдено</h1>
        <p className="mb-6 text-muted-foreground">Можливо, він уже відбувся або зник з афіші.</p>
        <ButtonLink to="/catalog">До каталогу</ButtonLink>
      </div>
    );

  const isOver = festival.endDate < new Date().toISOString().slice(0, 10);
  const openBooking = () => setBookingOpen(true);

  return (
    <div className="container pb-24 pt-4 sm:pt-8 lg:pb-0">
      <BackLink fallback="/catalog" className="-ml-2 mb-4">Каталог</BackLink>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-12">
          <FestivalHeader festival={festival} />
          <FestivalStats festival={festival} isOver={isOver} />

          <Section title="Про фестиваль">
            <p className="max-w-prose whitespace-pre-line leading-relaxed text-muted-foreground">{festival.longDescription}</p>
          </Section>

          <Section title="Лайнап" aside={<span className="text-sm text-muted-foreground">{plural(festival.artists.length, 'артист', 'артисти', 'артистів')}</span>}>
            <Lineup artists={festival.artists} />
          </Section>

          {festival.gallery && festival.gallery.length > 0 && (
            <Section title="Галерея">
              <FestivalGallery images={festival.gallery} name={festival.name} />
            </Section>
          )}

          <Tabs defaultValue="tickets">
            <TabsList>
              <TabsTrigger value="tickets">Квитки</TabsTrigger>
              <TabsTrigger value="schedule">Мій розклад</TabsTrigger>
              <TabsTrigger value="reviews">Відгуки</TabsTrigger>
              <TabsTrigger value="faq">FAQ</TabsTrigger>
            </TabsList>
            <TabsContent value="tickets"><TicketTypesList ticketTypes={festival.ticketTypes} /></TabsContent>
            <TabsContent value="schedule"><ScheduleBuilder festival={festival} /></TabsContent>
            <TabsContent value="reviews"><ReviewsList reviews={festival.reviews} /></TabsContent>
            <TabsContent value="faq">
              <Accordion className="rounded-3xl border bg-card px-5">
                {festival.faqs.map((item, i) => (
                  <AccordionItem key={i} value={i}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          </Tabs>
        </div>

        <aside>
          <div className="lg:sticky lg:top-6">
            <PurchaseCard festival={festival} isOver={isOver} onBuy={openBooking} />
          </div>
        </aside>
      </div>

      {!isOver && <MobileBuyBar minPrice={festival.minPrice} onBuy={openBooking} />}
      <BookingDialog festival={festival} open={bookingOpen} onOpenChange={setBookingOpen} />
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="container space-y-6 pt-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <Skeleton className="aspect-[4/3] rounded-3xl sm:aspect-[21/9]" />
          <Skeleton className="h-12 w-2/3" />
          <Skeleton className="h-6 w-1/2" />
        </div>
        <Skeleton className="hidden h-96 rounded-3xl lg:block" />
      </div>
    </div>
  );
}
