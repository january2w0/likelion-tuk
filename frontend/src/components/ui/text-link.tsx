import Link from "next/link";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const textLinkVariants = cva(
  "w-fit touch-manipulation [color:var(--link-color,var(--primary))] text-pretty underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] underline-offset-4 [-webkit-tap-highlight-color:transparent] transition-[color,text-decoration-color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] hover:[color:var(--link-hover,var(--foreground))] hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      mode: {
        inline:
          "inline [font-family:inherit] [font-size:inherit] [font-weight:600] [letter-spacing:inherit] [line-height:inherit] decoration-[color-mix(in_oklab,currentColor_70%,transparent)] [&_svg]:ms-1 [&_svg]:inline-block [&_svg]:size-[.9em] [&_svg]:align-[-.125em]",
        standalone:
          "inline-flex min-h-11 items-center gap-2 [font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)] [line-height:var(--sys-type-ui-leading)] [&_svg]:size-[var(--sys-icon-sm)]",
      },
      emphasis: {
        default: "",
        muted: "[color:var(--muted-foreground)] hover:[color:var(--foreground)]",
      },
    },
    defaultVariants: {
      mode: "standalone",
      emphasis: "default",
    },
  },
);

function TextLink({
  className,
  mode,
  emphasis,
  ...props
}: React.ComponentProps<typeof Link> & VariantProps<typeof textLinkVariants>) {
  return (
    <Link
      data-slot="text-link"
      className={cn(textLinkVariants({ mode, emphasis }), className)}
      {...props}
    />
  );
}

function ExternalTextLink({
  className,
  mode,
  emphasis,
  rel,
  target,
  ...props
}: React.ComponentProps<"a"> & VariantProps<typeof textLinkVariants>) {
  return (
    <a
      data-slot="text-link"
      className={cn(textLinkVariants({ mode, emphasis }), className)}
      rel={target === "_blank" ? (rel ?? "noreferrer") : rel}
      target={target}
      {...props}
    />
  );
}

export { ExternalTextLink, TextLink, textLinkVariants };
