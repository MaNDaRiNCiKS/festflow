import { Search } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { UserMenu } from "./UserMenu";
import { Button } from "@/components/ui/button";

export function MobileHeader({ onSearch }: { onSearch: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md lg:hidden">
      <div className="container flex h-16 items-center gap-1">
        <Logo />
        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Пошук" onClick={onSearch}>
            <Search />
          </Button>
          <ThemeToggle />
          <UserMenu compact />
        </div>
      </div>
    </header>
  );
}
