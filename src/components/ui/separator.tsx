import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { withBase } from "@/lib/utils";

function Separator({ className, orientation = "horizontal", ...props }: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      orientation={orientation}
      className={withBase(
        orientation === "horizontal" ? "h-px w-full shrink-0 bg-border" : "h-full w-px shrink-0 bg-border",
        className
      )}
      {...props}
    />
  );
}

export { Separator };
