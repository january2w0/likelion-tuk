import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground border-input h-9 w-full min-w-0 cursor-text rounded-[var(--sys-radius-control)] border bg-transparent px-3 py-1 [font-size:1rem] [font-weight:var(--sys-type-body-weight)] [line-height:1.5rem] [-webkit-tap-highlight-color:transparent] transition-[background-color,border-color,color,outline-color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium read-only:bg-[color-mix(in_oklab,var(--input)_36%,transparent)] read-only:text-muted-foreground disabled:cursor-not-allowed disabled:bg-[color-mix(in_oklab,var(--input)_54%,transparent)] disabled:opacity-70 md:[font-size:var(--sys-type-body-size)] md:[line-height:var(--sys-type-ui-leading)]",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
