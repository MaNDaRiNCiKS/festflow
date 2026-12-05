import { Armchair, CalendarCheck2, QrCode } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

const STEPS = [
  { Icon: Armchair, title: "Обери місце", text: "Інтерактивна схема майданчика: VIP, lounge чи фан-зона." },
  { Icon: CalendarCheck2, title: "Склади розклад", text: "Відмічай виступи — ми підсвітимо накладки в часі." },
  { Icon: QrCode, title: "Проходь за QR", text: "Квиток завжди в телефоні, друкувати нічого не треба." },
];

export function HowItWorks() {
  return (
    <section className="container pt-14 sm:pt-20">
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-foreground p-6 text-background sm:p-8">
          <h2 className="text-2xl font-bold leading-tight sm:text-3xl">Більше не пропускай жодного концерту</h2>
          <ButtonLink to="/catalog" className="self-start">
            До каталогу
          </ButtonLink>
        </div>
        {STEPS.map(({ Icon, title, text }, i) => (
          <div key={title} className="rounded-3xl border bg-card p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
            </div>
            <h3 className="mt-6 text-lg font-bold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
