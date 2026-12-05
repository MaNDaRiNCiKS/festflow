import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Holder } from "./types";

const FIELDS = [
  ["name", "Ім'я та прізвище (буде на квитку)", "text", "name"],
  ["email", "Email", "email", "email"],
  ["phone", "Телефон (необов'язково)", "tel", "tel"],
] as const;

function validate(h: Holder) {
  const e: Partial<Record<keyof Holder, string>> = {};
  if (h.name.trim().length < 2) e.name = "Введіть ім'я та прізвище";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(h.email)) e.email = "Некоректний email";
  if (h.phone && !/^\+?\d[\d\s()-]{8,}$/.test(h.phone)) e.phone = "Некоректний номер телефону";
  return e;
}

export function HolderForm({ value, onChange, onBack, onDone }: { value: Holder; onChange: (h: Holder) => void; onBack: () => void; onDone: () => void }) {
  const [errors, setErrors] = useState<Partial<Record<keyof Holder, string>>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(value);
    setErrors(found);
    if (Object.keys(found).length === 0) onDone();
  };

  return (
    <form className="mx-auto w-full max-w-md space-y-4" onSubmit={submit} noValidate>
      {FIELDS.map(([key, label, type, autoComplete]) => (
        <div key={key} className="space-y-2">
          <Label htmlFor={`b-${key}`}>{label}</Label>
          <Input
            id={`b-${key}`} type={type} autoComplete={autoComplete} value={value[key]}
            aria-invalid={!!errors[key]}
            aria-describedby={errors[key] ? `b-${key}-err` : undefined}
            onChange={(e) => onChange({ ...value, [key]: e.target.value })}
          />
          {errors[key] && <p id={`b-${key}-err`} className="text-xs text-destructive">{errors[key]}</p>}
        </div>
      ))}
      <div className="flex gap-2 pt-2">
        <Button type="button" variant="outline" size="lg" onClick={onBack}><ArrowLeft /> Назад</Button>
        <Button type="submit" size="lg" className="flex-1">До оплати</Button>
      </div>
    </form>
  );
}
