import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "@/lib/utils";

interface MarqueeProps extends useRender.ComponentProps<"div"> {
  /** Seconds for one loop. */
  duration?: number;
  pauseOnHover?: boolean;
  /** Copies of the content; enough to fill wide screens without a gap. */
  repeat?: number;
}

/** MagicUI Marquee, composed with Base UI's useRender so `render` can swap the root element. */
function Marquee({ className, children, duration = 40, pauseOnHover = true, repeat = 3, render, ...props }: MarqueeProps) {
  const track = "flex shrink-0 items-center justify-around gap-[var(--gap)] animate-marquee";
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn("group flex overflow-hidden [--gap:2rem] [gap:var(--gap)]", className),
        style: { "--duration": `${duration}s` } as React.CSSProperties,
        children: Array.from({ length: repeat }, (_, i) => (
          <div
            key={i}
            aria-hidden={i > 0 || undefined}
            className={cn(track, pauseOnHover && "group-hover:[animation-play-state:paused]")}
          >
            {children}
          </div>
        )),
      },
      props
    ),
  });
}

export { Marquee };
