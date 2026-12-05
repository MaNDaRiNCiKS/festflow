import { Toaster as SonnerToaster } from "sonner";
import { useTheme } from "@/components/theme-provider";

export function Toaster() {
  const { resolvedTheme: theme } = useTheme();
  return (
    <SonnerToaster
      position="top-center"
      theme={theme}
      richColors
      closeButton
      toastOptions={{
        style: {
          fontFamily: '"Golos Text", system-ui, sans-serif',
        },
      }}
    />
  );
}
