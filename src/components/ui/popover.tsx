import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { withBase } from "@/lib/utils";

const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;
const PopoverClose = PopoverPrimitive.Close;

function PopoverContent({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 8,
  ...props
}: PopoverPrimitive.Popup.Props & Pick<PopoverPrimitive.Positioner.Props, "side" | "align" | "sideOffset">) {
  return (
    <PopoverPrimitive.Portal>
      {/* collisionPadding keeps the popup inside the screen on narrow phones. */}
      <PopoverPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} collisionPadding={12} className="z-50 outline-none">
        <PopoverPrimitive.Popup
          className={withBase(
            "max-w-[calc(100vw-1.5rem)] origin-[var(--transform-origin)] rounded-3xl border bg-popover p-3 text-popover-foreground shadow-xl outline-none transition-[transform,opacity] duration-150 data-[ending-style]:scale-95 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0",
            className
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

export { Popover, PopoverTrigger, PopoverClose, PopoverContent };
