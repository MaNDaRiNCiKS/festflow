import { useEffect, useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { Mail, MapPin, Pencil, Phone, User } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@convex/_generated/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAppAuth } from '@/lib/auth';
import { formatDate } from '@/lib/utils';

function Field({ label, Icon, value }: { label: string; Icon: typeof Mail; value: string }) {
  return (
    <div className="min-w-0 rounded-2xl bg-muted/60 p-3.5">
      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><Icon className="size-3.5" />{label}</dt>
      <dd className="mt-1 break-words text-sm">{value || '—'}</dd>
    </div>
  );
}

export function ProfileInfo() {
  const auth = useAppAuth();
  const me = useQuery(api.users.me);
  const update = useMutation(api.users.updateProfile);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ phone: '', city: '', bio: '' });

  useEffect(() => {
    if (me) setForm({ phone: me.phone, city: me.city, bio: me.bio });
  }, [me]);

  const save = async () => {
    await update(form);
    setEditing(false);
    toast.success('Профіль оновлено');
  };

  const user = auth.user!;
  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-3">
        <CardTitle>Особиста інформація</CardTitle>
        {!editing ? (
          <Button variant="outline" size="sm" onClick={() => setEditing(true)}><Pencil />Редагувати</Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>Скасувати</Button>
            <Button size="sm" onClick={save}>Зберегти</Button>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {editing ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="p-phone">Телефон</Label><Input id="p-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="space-y-2"><Label htmlFor="p-city">Місто</Label><Input id="p-city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
            <div className="space-y-2 sm:col-span-2"><Label htmlFor="p-bio">Про себе</Label><Textarea id="p-bio" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></div>
          </div>
        ) : (
          <dl className="grid gap-3 sm:grid-cols-2">
            <Field label="Ім'я" Icon={User} value={user.name} />
            <Field label="Email" Icon={Mail} value={user.email} />
            <Field label="Телефон" Icon={Phone} value={form.phone} />
            <Field label="Місто" Icon={MapPin} value={form.city} />
            <div className="sm:col-span-2"><Field label="Про себе" Icon={User} value={form.bio} /></div>
          </dl>
        )}
        <p className="text-xs text-muted-foreground">
          Ім'я, email, фото та пароль керуються в Clerk —{' '}
          <button type="button" className="underline hover:text-foreground" onClick={auth.openProfile}>відкрити налаштування акаунта</button>.
          {user.joinedAt && <> Зареєстровано {formatDate(new Date(user.joinedAt))}.</>}
        </p>
      </CardContent>
    </Card>
  );
}
