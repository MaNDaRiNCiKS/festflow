import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from 'convex/react';
import { Flame, Star, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@convex/_generated/api';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useFestivals } from '@/lib/festivals';
import { formatDateShort } from '@/lib/utils';
import type { Festival } from '@/types';
import { CreateFestivalDialog } from './CreateFestivalDialog';
import { errorText } from './errorText';

export function FestivalsTable() {
  const festivals = useFestivals();
  const update = useMutation(api.festivals.update);
  const remove = useMutation(api.festivals.remove);
  const [toDelete, setToDelete] = useState<Festival | null>(null);

  const run = async (p: Promise<unknown>, ok: string) => {
    try {
      await p;
      toast.success(ok);
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  return (
    <div className="space-y-4">
      <CreateFestivalDialog />
      <div className="overflow-x-auto rounded-3xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Фестиваль</TableHead>
              <TableHead className="hidden sm:table-cell">Дата</TableHead>
              <TableHead>Продано</TableHead>
              <TableHead><Flame className="size-4" aria-label="Trending" /></TableHead>
              <TableHead><Star className="size-4" aria-label="Featured" /></TableHead>
              <TableHead><span className="sr-only">Дії</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...(festivals ?? [])].sort((a, b) => a.date.localeCompare(b.date)).map((f) => {
              const total = f.ticketTypes.reduce((s, t) => s + t.total, 0);
              const sold = f.ticketTypes.reduce((s, t) => s + (t.total - t.available), 0);
              return (
                <TableRow key={f.id}>
                  <TableCell className="min-w-40">
                    <Link to={`/festival/${f.slug}`} className="font-medium hover:text-primary">{f.name}</Link>
                    <div className="text-xs text-muted-foreground">{f.city}, {f.country}</div>
                  </TableCell>
                  <TableCell className="hidden whitespace-nowrap sm:table-cell">{formatDateShort(f.date)}</TableCell>
                  <TableCell className="whitespace-nowrap tabular-nums">{Math.round((sold / total) * 100)}%</TableCell>
                  <TableCell><Switch checked={f.trending} aria-label={`Trending: ${f.name}`} onCheckedChange={(v) => run(update({ id: f.id, patch: { trending: v } }), 'Збережено')} /></TableCell>
                  <TableCell><Switch checked={f.featured} aria-label={`Featured: ${f.name}`} onCheckedChange={(v) => run(update({ id: f.id, patch: { featured: v } }), 'Збережено')} /></TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon-sm" aria-label={`Видалити ${f.name}`} onClick={() => setToDelete(f)}>
                      <Trash2 />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Видалити «{toDelete?.name}»?</DialogTitle>
            <DialogDescription>Фестиваль зникне з каталогу. Це не можна скасувати.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setToDelete(null)}>Скасувати</Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (toDelete) void run(remove({ id: toDelete.id }), 'Видалено');
                setToDelete(null);
              }}
            >
              Видалити
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
