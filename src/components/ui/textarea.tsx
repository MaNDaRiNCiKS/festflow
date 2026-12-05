import * as React from "react";
import { cn } from "@/lib/utils";
import { fieldClass } from "./input";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(fieldClass, "min-h-24 resize-y py-2.5", className)} {...props} />
));
Textarea.displayName = "Textarea";

export { Textarea };
