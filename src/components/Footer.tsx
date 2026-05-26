import { Link } from "react-router-dom";
import {
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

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
    title: "Для організаторів",
    links: [
      { label: "Створити подію", to: "#", external: true },
      { label: "Партнерська програма", to: "#", external: true },
      { label: "API документація", to: "#", external: true },
    ],
  },
  {
    title: "Підтримка",
    links: [
      { label: "Центр допомоги", to: "#", external: true },
      { label: "Контакти", to: "#", external: true },
      { label: "Повернення квитків", to: "#", external: true },
    ],
  },
];

const SOCIALS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export function Footer() {
  const onSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    if (email) {
      toast.success("Підписку оформлено!", {
        description: `Ми надішлемо новини на ${email}`,
      });
      form.reset();
    }
  };

  return (
    <footer className="relative mt-32 border-t border-border overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern-light dark:bg-grid-pattern bg-[size:40px_40px] [mask-image:linear-gradient(180deg,transparent,black_30%,black_70%,transparent)] opacity-50" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-radial-fade opacity-50 pointer-events-none" />

      <div className="container relative py-16">
        {/* Newsletter */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-500/10 via-brand-500/5 to-transparent border border-brand-500/20 p-8 sm:p-12 mb-16 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Не пропусти{" "}
                <span className="text-gradient-brand">найкращі івенти</span>
              </h3>
              <p className="mt-3 text-muted-foreground max-w-md">
                Першими дізнавайся про нові фестивалі, ексклюзивні знижки та
                пресейл-квитки.
              </p>
            </div>
            <form
              onSubmit={onSubscribe}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  name="email"
                  required
                  placeholder="email@example.com"
                  className="pl-10 h-12 bg-background/50 backdrop-blur-sm"
                />
              </div>
              <Button type="submit" variant="brand" size="lg">
                Підписатись
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="col-span-2 lg:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground max-w-sm leading-relaxed">
              Найбільша платформа для бронювання квитків на фестивалі та
              концерти в Україні. Від інді-вечірок до стадіонних шоу.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-border hover:border-brand-500/40 hover:bg-accent transition-all hover:scale-110"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((section) => (
            <div key={section.title}>
              <h4 className="font-display font-semibold text-sm mb-4 tracking-tight">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.to}
                        className="text-sm text-muted-foreground hover:text-brand-500 transition-colors inline-flex items-center gap-1 group"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className="text-sm text-muted-foreground hover:text-brand-500 transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} FestFlow. Всі права захищені. Зроблено
            з <span className="text-brand-500">♥</span> в Україні.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
