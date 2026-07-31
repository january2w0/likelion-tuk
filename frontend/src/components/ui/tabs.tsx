"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";

import { cn } from "@/lib/utils";

function Tabs({
  className,
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  );
}

function TabsList({
  className,
  ...props
}: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "text-muted-foreground inline-flex min-h-9 max-w-full w-fit touch-pan-x items-center justify-start gap-1 overflow-x-auto overscroll-x-contain border-b border-border bg-transparent p-0 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  ...props
}: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "text-muted-foreground relative -mb-px inline-flex h-9 min-w-max flex-1 touch-manipulation cursor-pointer items-center justify-center gap-[var(--sys-space-1-5)] rounded-none border-x-0 border-t-0 border-b-2 border-transparent bg-transparent px-3 py-1 [font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)] [line-height:var(--sys-type-ui-leading)] whitespace-nowrap shadow-none [-webkit-tap-highlight-color:transparent] transition-[background-color,border-color,color,outline-color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] hover:bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] hover:text-foreground data-active:border-primary data-active:bg-transparent data-active:text-foreground data-active:shadow-none focus-visible:z-10 focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
