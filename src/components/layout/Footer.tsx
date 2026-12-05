import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const FOOTER_LINKS = [
  {
    title: "Платформа",
    links: [
      { label: "Головна", to: "/" },
      { label: "Каталог", to: "/catalog" },
      { label: "Профіль", to: "/profile" },
    ],
  },
  {
    title: "Організаторам",
    links: [
      { label: "Створити подію", to: "/info/organizers" },
      { label: "Партнерська програма", to: "/info/partners" },
      { label: "API документація", to: "/info/api" },
    ],
  },
  {
    title: "Підтримка",
    links: [
      { label: "Центр допомоги", to: "/info/help" },
      { label: "Контакти", to: "/info/contacts" },
      { label: "Повернення квитків", to: "/info/refunds" },
    ],
  },
];

export function Footer() {
  const onSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if ((form.elements.namedItem("email") as HTMLInputElement).value) {
      toast.success("Дякуємо за інтерес!", { description: "Це демо: розсилка поки не працює, email нікуди не збережено." });
      form.reset();
    }
  };

  return (
    <footer className="container mt-20 pb-6">
      <div className="rounded-3xl border bg-card p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="max-w-sm space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Квитки на фестивалі України та Європи з вибором місць на схемі й QR-квитками. Навчальний проєкт: оплата імітується.
            </p>
            <form onSubmit={onSubscribe} className="flex gap-2">
              <Input type="email" name="email" required placeholder="Email для новин" aria-label="Email для розсилки" className="rounded-full" />
              <Button type="submit" variant="contrast">Підписатись</Button>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_LINKS.map((section) => (
              <div key={section.title}>
                <h2 className="eyebrow mb-4 font-mono">{section.title}</h2>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="text-sm transition-colors hover:text-primary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} FestFlow · Курсовий проєкт</p>
          <nav aria-label="Правова інформація" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/info/privacy" className="hover:text-foreground">Конфіденційність</Link>
            <Link to="/info/terms" className="hover:text-foreground">Умови використання</Link>
            <Link to="/info/cookies" className="hover:text-foreground">Cookie</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
