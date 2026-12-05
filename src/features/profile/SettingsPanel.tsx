import { LogOut, Monitor, Moon, Settings, ShieldCheck, Sun } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useTheme, type Theme } from '@/components/theme-provider';
import { useAppAuth } from '@/lib/auth';
import { cn } from '@/lib/utils';

const THEMES: { value: Theme; label: string; hint: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'Світла', hint: 'Для денного перегляду', Icon: Sun },
  { value: 'dark', label: 'Темна', hint: 'Для нічних сесій', Icon: Moon },
  { value: 'system', label: 'Системна', hint: 'Як у вашому пристрої', Icon: Monitor },
];
const NOTIFICATIONS = ['Нові фестивалі', 'Знижки на квитки', 'Нагадування про подію', 'Зміни в розкладі'];

export function SettingsPanel() {
  const auth = useAppAuth();
  const { theme, setTheme } = useTheme();

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Тема оформлення</CardTitle>
          <CardDescription>Обери, як FestFlow має виглядати для тебе.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-3 sm:gap-3" role="radiogroup" aria-label="Тема">
            {THEMES.map(({ value, label, hint, Icon }) => (
              <button
                type="button" key={value} role="radio" aria-checked={theme === value} onClick={() => setTheme(value)}
                className={cn(
                  'flex items-center gap-3 rounded-2xl border p-4 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                  theme === value ? 'border-foreground bg-accent' : 'hover:border-foreground/30'
                )}
              >
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="block font-medium">{label}</span>
                  <span className="block text-xs text-muted-foreground">{hint}</span>
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Сповіщення</CardTitle>
          <CardDescription>Демо: налаштування не надсилаються на сервер.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1">
          {NOTIFICATIONS.map((label) => (
            <label key={label} className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-sm">
              {label}
              <Switch defaultChecked aria-label={label} />
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Акаунт</CardTitle>
          <CardDescription>Безпека, вхід і вихід.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Button variant="outline" onClick={auth.openProfile}><Settings />Акаунт і безпека</Button>
          {auth.isAdmin && <ButtonLink to="/admin" variant="outline"><ShieldCheck />Адмінка</ButtonLink>}
          <Button variant="ghost" className="text-destructive" onClick={auth.signOut}><LogOut />Вийти</Button>
        </CardContent>
      </Card>
    </div>
  );
}
