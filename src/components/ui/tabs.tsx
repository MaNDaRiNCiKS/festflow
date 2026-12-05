import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { withBase } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

/**
 * Pill tabs with a sliding indicator. Phones: tabs share the full width, icon above a small label.
 * The scroll wrapper is a last resort if labels still don't fit.
 */
function TabsList({ className, children, ...props }: TabsPrimitive.List.Props) {
  return (
    <div className="scrollbar-hidden max-w-full overflow-x-auto">
      <TabsPrimitive.List
        className={withBase("relative z-0 grid w-full min-w-max auto-cols-fr grid-flow-col items-center gap-0.5 rounded-3xl sm:gap-1 bg-muted p-1 sm:inline-flex sm:w-max sm:rounded-full", className)}
        {...props}
      >
        {children}
        <TabsPrimitive.Indicator className="absolute left-0 top-1/2 -z-10 h-[calc(100%-0.5rem)] w-[var(--active-tab-width)] -translate-y-1/2 translate-x-[var(--active-tab-left)] rounded-full bg-background shadow-sm transition-[transform,width] duration-200 ease-out" />
      </TabsPrimitive.List>
    </div>
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      className={withBase(
        "flex min-h-11 shrink-0 select-none flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-[1.25rem] px-1 py-1.5 text-[11px] font-medium sm:h-9 sm:min-h-0 sm:flex-row sm:gap-1.5 sm:rounded-full sm:px-4 sm:py-0 sm:text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[active]:text-foreground data-[disabled]:opacity-50 [&_svg]:size-4",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel className={withBase("mt-6 outline-none", className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
