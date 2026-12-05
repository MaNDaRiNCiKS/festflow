import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Home, RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { SignalLost } from "./SignalLost";

/** Shown instead of React Router's raw stack trace when a page throws while rendering. */
export function RouteError() {
  const error = useRouteError();
  const detail = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : String(error);
  console.error(error);

  return (
    <div className="container flex min-h-dvh items-center justify-center py-16">
      <div className="max-w-md text-center">
        <SignalLost className="mb-8" />
        <p className="eyebrow mb-3">Звук пропав</p>
        <h1 className="mb-3 text-3xl font-bold sm:text-4xl">Щось пішло не так</h1>
        <p className="mb-2 text-muted-foreground">Сторінка зламалась під час завантаження. Спробуйте оновити її — найчастіше це допомагає.</p>
        {import.meta.env.DEV && <code className="mb-6 block break-all rounded-2xl bg-muted p-3 text-left text-xs text-muted-foreground">{detail}</code>}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={() => window.location.reload()}>
            <RotateCcw /> Оновити сторінку
          </Button>
          <ButtonLink to="/" reloadDocument variant="outline" size="lg">
            <Home /> На головну
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
