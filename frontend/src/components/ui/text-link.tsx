import Link from "next/link";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const textLinkVariants = cva(
  "inline-flex min-h-11 w-fit touch-manipulation items-center gap-2 [color:var(--link-color,var(--primary))] [font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)] [line-height:var(--sys-type-ui-leading)] text-pretty underline decoration-[color-mix(in_oklab,currentColor_40%,transparent)] underline-offset-4 [-webkit-tap-highlight-color:transparent] transition-[color,text-decoration-color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] hover:[color:var(--link-hover,var(--foreground))] hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:pointer-events-none [&_svg]:size-[var(--sys-icon-sm)] [&_svg]:shrink-0",
  {
    variants: {
      emphasis: {
        default: "",
        muted: "[color:var(--muted-foreground)] hover:[color:var(--foreground)]",
      },
    },
    defaultVariants: {
      emphasis: "default",
    },
  },
);

function TextLink({
  className,
  emphasis,
  ...props
}: React.ComponentProps<typeof Link> & VariantProps<typeof textLinkVariants>) {
  return (
    <Link
      data-slot="text-link"
      className={cn(textLinkVariants({ emphasis }), className)}
      {...props}
    />
  );
}

function ExternalTextLink({
  className,
  emphasis,
  rel,
  target,
  ...props
}: React.ComponentProps<"a"> & VariantProps<typeof textLinkVariants>) {
  return (
    <a
      data-slot="text-link"
      className={cn(textLinkVariants({ emphasis }), className)}
      rel={target === "_blank" ? (rel ?? "noreferrer") : rel}
      target={target}
      {...props}
    />
  );
}

export { ExternalTextLink, TextLink, textLinkVariants };
