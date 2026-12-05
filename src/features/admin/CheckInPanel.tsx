import { useState } from 'react';
import { useMutation } from 'convex/react';
import { Scanner } from '@yudiel/react-qr-scanner';
import { CheckCircle2, ScanLine, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@convex/_generated/api';
import { parseSeatId } from '@convex/shared/venue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { errorText } from './errorText';

type CheckResult = Awaited<ReturnType<ReturnType<typeof useMutation<typeof api.orders.checkIn>>>>;

export function CheckInPanel() {
  const checkIn = useMutation(api.orders.checkIn);
  const [camera, setCamera] = useState(false);
  const [code, setCode] = useState('');
  const [result, setResult] = useState<CheckResult | null>(null);
  const [lastCode, setLastCode] = useState('');

  const check = async (c: string) => {
    if (!c.trim() || c === lastCode) return; // the scanner fires repeatedly for the same code
    setLastCode(c);
    try {
      const r = await checkIn({ code: c });
      setResult(r);
      if (r.ok) navigator.vibrate?.(100);
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="grid aspect-square w-full max-w-sm place-items-center overflow-hidden rounded-3xl border bg-muted">
          {camera ? (
            <Scanner onScan={(codes) => codes[0] && void check(codes[0].rawValue)} formats={['qr_code']} />
          ) : (
            <Button variant="outline" onClick={() => setCamera(true)}><ScanLine />Увімкнути камеру</Button>
          )}
        </div>
        <form className="flex max-w-sm gap-2" onSubmit={(e) => (e.preventDefault(), setLastCode(''), void check(code))}>
          <Input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Або введіть код квитка" aria-label="Код квитка" className="rounded-full" />
          <Button type="submit">Перевірити</Button>
        </form>
      </div>

      {result && (
        <div className={cn('h-fit space-y-2 rounded-3xl border-2 p-5 sm:p-6', result.ok ? 'border-success bg-success/10' : 'border-destructive bg-destructive/10')} role="status">
          <div className="flex items-center gap-2 font-display text-2xl font-bold">
            {result.ok ? <CheckCircle2 className="size-7 text-success" /> : <XCircle className="size-7 text-destructive" />}
            {result.ok ? 'Прохід дозволено' : 'Відмова'}
          </div>
          {!result.ok && <p className="text-destructive">{result.reason}</p>}
          {'holderName' in result && (
            <dl className="space-y-0.5 text-sm">
              <div><dt className="inline text-muted-foreground">Фестиваль: </dt><dd className="inline">{result.festival}</dd></div>
              <div><dt className="inline text-muted-foreground">Власник: </dt><dd className="inline">{result.holderName}</dd></div>
              <div><dt className="inline text-muted-foreground">Квиток: </dt><dd className="inline">{result.ticketName}{result.seatId && ` · ${parseSeatId(result.seatId)?.label}`}</dd></div>
            </dl>
          )}
        </div>
      )}
    </div>
  );
}
