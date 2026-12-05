import { CheckCircle2, Ticket } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";

export function BookingSuccess({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-4 py-6 text-center">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-success/15">
        <CheckCircle2 className="size-8 text-success" aria-hidden="true" />
      </span>
      <h3 className="text-2xl font-bold">Оплата пройшла!</h3>
      <p className="mx-auto max-w-sm text-muted-foreground">
        Квитки з QR-кодами вже у вашому профілі. Покажіть їх на вході — роздруковувати не треба.
      </p>
      <div className="flex flex-col justify-center gap-2 sm:flex-row">
        <ButtonLink to="/profile?tab=bookings" onClick={onClose}>
          <Ticket /> Мої квитки
        </ButtonLink>
        <Button variant="outline" onClick={onClose}>Закрити</Button>
      </div>
    </div>
  );
}
