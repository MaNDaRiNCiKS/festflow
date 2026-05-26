import { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, User, Heart, Ticket, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useUserStore } from "@/store/userStore";

const NAV_LINKS = [
  { to: "/", label: "Головна" },
  { to: "/catalog", label: "Каталог" },
  { to: "/profile", label: "Профіль" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const favorites = useUserStore((s) => s.favorites);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/catalog?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery("");
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 transition-all duration-300",
          scrolled
            ? "py-2"
            : "py-4"
        )}
      >
        <div className="container">
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-2xl border transition-all duration-300 px-3 sm:px-5 py-2.5",
              scrolled
                ? "glass-strong border-border/50 shadow-xl"
                : "border-transparent"
            )}
          >
            <div className="flex items-center gap-8">
              <Logo />
              <nav className="hidden lg:flex items-center gap-1">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="relative z-10">{link.label}</span>
                        {isActive && (
                          <motion.div
                            layoutId="navbar-active"
                            className="absolute inset-0 rounded-lg bg-accent"
                            transition={{
                              type: "spring",
                              bounce: 0.25,
                              duration: 0.5,
                            }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Пошук"
                    className="hidden sm:inline-flex"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogTitle>Пошук фестивалів</DialogTitle>
                  <form onSubmit={onSearchSubmit} className="space-y-3">
                    <div className="relative">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        autoFocus
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Atlas Weekend, Океан Ельзи, Київ..."
                        className="pl-10 h-12 text-base"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span>Спробуй:</span>
                      {["Київ", "Електронна", "Рок", "Літо 2026"].map((s) => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setSearchQuery(s)}
                          className="px-2.5 py-1 rounded-md border border-border hover:border-brand-500/40 hover:text-foreground transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <Button type="submit" variant="brand" className="w-full">
                      Шукати
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>

              <Link to="/profile?tab=favorites" className="relative hidden sm:inline-flex">
                <Button variant="ghost" size="icon" aria-label="Обране">
                  <Heart className="h-4 w-4" />
                </Button>
                {favorites.length > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-brand-500 animate-pulse" />
                )}
              </Link>

              <ThemeToggle />

              <Link to="/profile" className="hidden sm:block">
                <Button variant="brand" size="sm">
                  <User className="h-4 w-4" />
                  Профіль
                </Button>
              </Link>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border hover:border-brand-500/40 transition-colors"
                aria-label="Меню"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={mobileOpen ? "x" : "menu"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {mobileOpen ? (
                      <X className="h-4 w-4" />
                    ) : (
                      <Menu className="h-4 w-4" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 lg:hidden pt-24 px-6 bg-background/95 backdrop-blur-xl"
          >
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05 }}
              className="flex flex-col gap-2"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between p-4 rounded-xl text-lg font-medium border transition-all",
                        isActive
                          ? "border-brand-500/40 bg-brand-500/10 text-foreground"
                          : "border-border text-muted-foreground hover:border-brand-500/40 hover:text-foreground"
                      )
                    }
                  >
                    {link.label}
                    <span className="text-brand-500">→</span>
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="mt-4 grid grid-cols-2 gap-2"
              >
                <Button
                  variant="outline"
                  className="h-12"
                  onClick={() => {
                    setSearchOpen(true);
                    setMobileOpen(false);
                  }}
                >
                  <Search className="h-4 w-4" /> Пошук
                </Button>
                <Link to="/profile?tab=bookings">
                  <Button variant="brand" className="h-12 w-full">
                    <Ticket className="h-4 w-4" /> Мої квитки
                  </Button>
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
