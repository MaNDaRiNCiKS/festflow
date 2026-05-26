import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useThemeStore } from "@/store/themeStore";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Перемкнути тему"
      className={cn(
        "relative h-10 w-10 rounded-lg border border-border bg-background/50 backdrop-blur-md transition-all hover:border-brand-500/40 hover:bg-accent overflow-hidden group",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={theme}
          initial={{ y: -20, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="absolute inset-0 grid place-items-center"
        >
          {theme === "dark" ? (
            <Moon className="h-4 w-4 text-brand-400" />
          ) : (
            <Sun className="h-4 w-4 text-brand-500" />
          )}
        </motion.div>
      </AnimatePresence>
    </button>
  );
}
