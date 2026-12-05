import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "@/lib/utils";

interface NumberTickerProps extends useRender.ComponentProps<"span"> {
  value: number;
  format?: (n: number) => string;
}

const defaultFormat = (n: number) => Math.round(n).toLocaleString("uk-UA");

/** MagicUI NumberTicker on Base UI's useRender: counts up once when scrolled into view. */
function NumberTicker({ value, format = defaultFormat, className, render, ...props }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const digits = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 40, stiffness: 120 });
  const inView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(
    () =>
      spring.on("change", (v) => {
        if (digits.current) digits.current.textContent = format(v);
      }),
    [spring, format]
  );

  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: mergeProps<"span">(
      {
        className: cn("inline-block tabular-nums", className),
        children: (
          <>
            {/* Screen readers get the final value; the animated digits are decorative. */}
            <span ref={digits} aria-hidden="true">{format(0)}</span>
            <span className="sr-only">{format(value)}</span>
          </>
        ),
      },
      props
    ),
  });
}

export { NumberTicker };
