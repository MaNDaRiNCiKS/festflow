import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "@/lib/utils";

type Props = useRender.ComponentProps<"div">;

const part = (base: string, tag: "div" | "h3" | "p" = "div") =>
  function CardPart({ className, render, ...props }: Props) {
    return useRender({ defaultTagName: tag, render, props: mergeProps<"div">({ className: cn(base, className) }, props) });
  };

const Card = part("rounded-2xl border border-border bg-card text-card-foreground");
const CardHeader = part("flex flex-col gap-1 p-5 sm:p-6");
const CardTitle = part("font-display text-lg font-semibold leading-tight", "h3");
const CardDescription = part("text-sm text-muted-foreground", "p");
const CardContent = part("p-5 pt-0 sm:p-6 sm:pt-0");
const CardFooter = part("flex items-center gap-2 p-5 pt-0 sm:p-6 sm:pt-0");

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
