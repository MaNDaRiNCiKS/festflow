import { Input as InputPrimitive } from "@base-ui/react/input";
import { withBase } from "@/lib/utils";

export const fieldClass =
  "w-full min-w-0 rounded-xl border border-input bg-card px-3.5 text-base outline-none transition-colors placeholder:text-muted-foreground hover:border-foreground/30 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive sm:text-sm";

function Input({ className, ...props }: InputPrimitive.Props) {
  return <InputPrimitive className={withBase(`${fieldClass} h-11`, className)} {...props} />;
}

export { Input };
