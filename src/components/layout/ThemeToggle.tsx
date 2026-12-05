import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@/components/ui/menu";
import { useTheme, type Theme } from "@/components/theme-provider";

const OPTIONS: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Світла", Icon: Sun },
  { value: "dark", label: "Темна", Icon: Moon },
  { value: "system", label: "Системна", Icon: Monitor },
];

/** shadcn "mode toggle": Sun/Moon swap via the `dark` class, menu with light / dark / system. */
export function ThemeToggle({ className, side = "bottom" }: { className?: string; side?: "top" | "bottom" }) {
  const { theme, setTheme } = useTheme();
  return (
    <Menu>
      <MenuTrigger render={<Button variant="ghost" size="icon" className={cn("relative", className)} />}>
        <Sun className="rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100" />
        <span className="sr-only">Перемкнути тему</span>
      </MenuTrigger>
      <MenuContent side={side} className="min-w-44">
        <MenuRadioGroup value={theme} onValueChange={(v) => setTheme(v as Theme)}>
          {OPTIONS.map(({ value, label, Icon }) => (
            <MenuRadioItem key={value} value={value}>
              <Icon /> {label}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  );
}
