import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { withBase } from "@/lib/utils";

/** Pass `thumbLabels` — one aria-label per thumb (a range slider has two). */
function Slider({ className, thumbLabels, ...props }: SliderPrimitive.Root.Props & { thumbLabels: string[] }) {
  return (
    <SliderPrimitive.Root className={withBase("w-full", className)} {...props}>
      <SliderPrimitive.Control className="flex w-full touch-none select-none items-center py-3">
        <SliderPrimitive.Track className="relative h-1.5 w-full rounded-full bg-muted">
          <SliderPrimitive.Indicator className="rounded-full bg-primary" />
          {thumbLabels.map((label, i) => (
            <SliderPrimitive.Thumb
              key={label}
              index={thumbLabels.length > 1 ? i : undefined}
              aria-label={label}
              className="size-6 rounded-full border-2 border-primary bg-background shadow-sm outline-none has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ring/30"
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
