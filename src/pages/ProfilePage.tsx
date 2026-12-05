import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from 'convex/react';
import { Heart, LogIn, Settings, Ticket, User } from 'lucide-react';
import { api } from '@convex/_generated/api';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EmptyState } from '@/components/shared/EmptyState';
import { FestivalGrid } from '@/features/festivals/FestivalGrid';
import { ProfileHeader } from '@/features/profile/ProfileHeader';
import { OrderCard } from '@/features/profile/OrderCard';
import { ProfileInfo } from '@/features/profile/ProfileInfo';
import { SettingsPanel } from '@/features/profile/SettingsPanel';
import { useAppAuth } from '@/lib/auth';
import { useFestivals } from '@/lib/festivals';
import { useFavorites } from '@/hooks/useFavorites';

const TABS = ['bookings', 'favorites', 'info', 'settings'] as const;

export default function ProfilePage() {
  const auth = useAppAuth();
  const [params, setParams] = useSearchParams();
  const tab = TABS.find((t) => t === params.get('tab')) ?? 'bookings';

  if (!auth.isLoaded) return <div className="container py-12 text-muted-foreground">Завантаження…</div>;
  if (!auth.isSignedIn || !auth.user)
    return (
      <div className="container max-w-md space-y-4 py-16 text-center sm:py-24">
        <span className="mx-auto grid size-16 place-items-center rounded-3xl bg-primary text-primary-foreground"><User className="size-7" /></span>
        <h1 className="text-3xl font-bold">Увійдіть у профіль</h1>
        <p className="text-muted-foreground">Тут будуть ваші квитки з QR-кодами, обране та розклад виступів.</p>
        <Button size="lg" onClick={auth.signIn} disabled={!auth.enabled}>
          <LogIn /> Увійти або зареєструватися
        </Button>
        {!auth.enabled && <p className="text-xs text-muted-foreground">Вхід через Clerk ще не налаштовано (немає VITE_CLERK_PUBLISHABLE_KEY).</p>}
      </div>
    );

  // Tabs replace the history entry: switching tabs shouldn't fill up the Back stack.
  return <Profile tab={tab} onTab={(t) => setParams({ tab: t }, { replace: true })} />;
}

function Profile({ tab, onTab }: { tab: string; onTab: (t: string) => void }) {
  const auth = useAppAuth();
  const navigate = useNavigate();
  const orders = useQuery(api.orders.mine);
  const { ids: favorites } = useFavorites();
  const festivals = useFestivals();
  const confirmed = orders?.filter((o) => o.status === 'confirmed') ?? [];

  return (
    <div className="container max-w-6xl pt-6 sm:pt-10">
      <ProfileHeader
        user={auth.user!}
        isAdmin={auth.isAdmin}
        ticketsCount={confirmed.reduce((s, o) => s + o.tickets.length, 0)}
        spent={confirmed.reduce((s, o) => s + o.total, 0)}
      />

      <Tabs value={tab} onValueChange={(v) => onTab(String(v))}>
        <TabsList>
          <TabsTrigger value="bookings"><Ticket />Квитки</TabsTrigger>
          <TabsTrigger value="favorites"><Heart />Обране {favorites.length > 0 && `(${favorites.length})`}</TabsTrigger>
          <TabsTrigger value="info"><User />Дані</TabsTrigger>
          <TabsTrigger value="settings"><Settings />Налаштування</TabsTrigger>
        </TabsList>

        <TabsContent value="bookings" className="space-y-4">
          {orders === undefined ? (
            <Skeleton className="h-40 rounded-3xl" />
          ) : orders.length === 0 ? (
            <EmptyState icon={Ticket} title="Ще немає квитків" description="Знайдіть свій фестиваль у каталозі." actionLabel="До каталогу" onAction={() => navigate('/catalog')} />
          ) : (
            orders.map((o) => <OrderCard key={o._id} order={o} />)
          )}
        </TabsContent>

        <TabsContent value="favorites">
          {favorites.length === 0 ? (
            <EmptyState icon={Heart} title="Обране порожнє" description="Натисніть на сердечко на будь-якому фестивалі." actionLabel="До каталогу" onAction={() => navigate('/catalog')} />
          ) : (
            <FestivalGrid festivals={festivals?.filter((f) => favorites.includes(f.id))} skeletons={favorites.length} />
          )}
        </TabsContent>

        <TabsContent value="info"><ProfileInfo /></TabsContent>
        <TabsContent value="settings"><SettingsPanel /></TabsContent>
      </Tabs>
    </div>
  );
}
