import { Toaster as SonnerToaster } from "sonner";
import { useThemeStore } from "@/store/themeStore";

export function Toaster() {
  const theme = useThemeStore((s) => s.theme);
  return (
    <SonnerToaster
      position="top-right"
      theme={theme}
      richColors
      closeButton
      toastOptions={{
        style: {
          fontFamily: "Inter, system-ui, sans-serif",
        },
      }}
    />
  );
}
