import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const SUGGESTIONS = ["Київ", "Tomorrowland", "Океан Ельзи", "Польща"];

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onOpenChange(false);
    navigate(`/catalog?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Пошук фестивалів</DialogTitle>
          <DialogDescription>Назва, артист, місто чи країна</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              enterKeyHint="search"
              aria-label="Пошуковий запит"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Наприклад, Tomorrowland"
              className="h-12 rounded-full pl-11"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <Button key={s} type="button" variant="secondary" size="sm" onClick={() => setQuery(s)}>
                {s}
              </Button>
            ))}
          </div>
          <Button type="submit" size="lg" className="w-full">
            Шукати <ArrowRight />
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
