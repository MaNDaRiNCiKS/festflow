import * as React from "react";
import { Link, type LinkProps } from "react-router-dom";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, withBase } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium outline-none transition-[background-color,color,border-color,transform] duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none data-[disabled]:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground data-[disabled]:bg-muted data-[disabled]:text-muted-foreground",
        contrast: "bg-foreground text-background hover:bg-foreground/85 disabled:opacity-40",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/70 disabled:opacity-50",
        outline: "border border-input bg-transparent hover:border-foreground/30 hover:bg-accent disabled:opacity-50",
        ghost: "hover:bg-accent disabled:opacity-50",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:opacity-50",
        link: "h-auto rounded-none px-0 text-foreground underline-offset-4 hover:underline active:scale-100",
      },
      size: {
        sm: "h-9 px-3.5 text-sm [&_svg]:size-4",
        default: "h-11 px-5 text-sm [&_svg]:size-4",
        lg: "h-12 px-6 text-base [&_svg]:size-5",
        icon: "size-11 [&_svg]:size-[1.125rem]",
        "icon-sm": "size-9 [&_svg]:size-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

// forwardRef: Base UI triggers (Menu, Popover, Dialog) render through Button and need its ref for positioning and focus.
const Button = React.forwardRef<HTMLButtonElement, ButtonPrimitive.Props & ButtonVariantProps>(
  ({ className, variant, size, ...props }, ref) => (
    <ButtonPrimitive ref={ref} className={withBase(buttonVariants({ variant, size }), className)} {...props} />
  )
);
Button.displayName = "Button";

/** Navigation that looks like a button. Links keep link semantics instead of being rendered through Button. */
const ButtonLink = React.forwardRef<HTMLAnchorElement, LinkProps & ButtonVariantProps>(
  ({ className, variant, size, ...props }, ref) => (
    <Link ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
ButtonLink.displayName = "ButtonLink";

export { Button, ButtonLink, buttonVariants };
