import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { withBase } from "@/lib/utils";

function Avatar({ className, ...props }: AvatarPrimitive.Root.Props) {
  return (
    <AvatarPrimitive.Root
      className={withBase("relative inline-flex size-10 shrink-0 select-none overflow-hidden rounded-full bg-muted", className)}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return <AvatarPrimitive.Image className={withBase("size-full object-cover", className)} {...props} />;
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      className={withBase("flex size-full items-center justify-center bg-secondary font-semibold uppercase", className)}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
