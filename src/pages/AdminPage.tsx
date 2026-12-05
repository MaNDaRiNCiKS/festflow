import { BarChart3, ScanLine, ShieldAlert, Star } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHeader } from '@/components/shared/PageHeader';
import { SalesStats } from '@/features/admin/SalesStats';
import { FestivalsTable } from '@/features/admin/FestivalsTable';
import { CheckInPanel } from '@/features/admin/CheckInPanel';
import { useAppAuth } from '@/lib/auth';

export default function AdminPage() {
  const auth = useAppAuth();
  if (!auth.isLoaded) return null;
  if (!auth.isAdmin)
    return (
      <div className="container max-w-md space-y-4 py-16 text-center sm:py-24">
        <span className="mx-auto grid size-16 place-items-center rounded-3xl bg-muted"><ShieldAlert className="size-7 text-muted-foreground" /></span>
        <h1 className="text-3xl font-bold">Лише для організаторів</h1>
        <p className="text-muted-foreground">Потрібна роль <code>admin</code> у Clerk (public metadata).</p>
        <ButtonLink to="/" variant="outline">На головну</ButtonLink>
      </div>
    );

  return (
    <div className="container max-w-6xl pt-6 sm:pt-10">
      <PageHeader eyebrow="Організатор" title="Кабінет організатора" />
      <Tabs defaultValue="stats">
        <TabsList>
          <TabsTrigger value="stats"><BarChart3 />Продажі</TabsTrigger>
          <TabsTrigger value="festivals"><Star />Фестивалі</TabsTrigger>
          <TabsTrigger value="checkin"><ScanLine />Вхід (QR)</TabsTrigger>
        </TabsList>
        <TabsContent value="stats"><SalesStats /></TabsContent>
        <TabsContent value="festivals"><FestivalsTable /></TabsContent>
        <TabsContent value="checkin"><CheckInPanel /></TabsContent>
      </Tabs>
    </div>
  );
}
