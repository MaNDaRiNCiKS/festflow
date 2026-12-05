import { useEffect } from "react";
import { useBlocker } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

/**
 * Navigation guard for an unfinished booking. In-app navigation (links, the phone's Back
 * gesture) is held until the buyer confirms, so history stays intact and held seats are
 * released properly. Tab close / reload falls back to the browser's own prompt.
 */
export function LeaveBookingGuard({ active, onLeave }: { active: boolean; onLeave: () => void }) {
  const blocker = useBlocker(({ currentLocation, nextLocation }) => active && currentLocation.pathname !== nextLocation.pathname);

  useEffect(() => {
    if (!active) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [active]);

  const blocked = blocker.state === "blocked";
  return (
    <Dialog open={blocked} onOpenChange={(o) => !o && blocked && blocker.reset()}>
      <DialogContent className="sm:max-w-md" showClose={false}>
        <DialogHeader className="pr-0">
          <DialogTitle>Покинути оформлення?</DialogTitle>
          <DialogDescription>Замовлення ще не оплачене. Якщо вийти, заброньовані місця повернуться в продаж.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => blocked && blocker.reset()}>
            Залишитись
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              if (!blocked) return;
              onLeave();
              blocker.proceed();
            }}
          >
            Вийти
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
