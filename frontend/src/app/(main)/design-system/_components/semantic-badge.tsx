import { cva, type VariantProps } from "class-variance-authority";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const semanticBadgeVariants = cva("rounded-md", {
  variants: {
    tone: {
      cohort: "border-primary/20 bg-primary/10 text-primary",
      neutral: "border-border bg-muted/70 text-muted-foreground",
      info: "border-secondary/30 bg-secondary/10 text-secondary",
      success:
        "border-[color-mix(in_oklab,var(--ds-status-success)_32%,transparent)] bg-[color-mix(in_oklab,var(--ds-status-success)_12%,transparent)] text-[var(--ds-status-success)]",
      warning:
        "border-[color-mix(in_oklab,var(--ds-status-warning)_32%,transparent)] bg-[color-mix(in_oklab,var(--ds-status-warning)_12%,transparent)] text-[var(--ds-status-warning)]",
      frontend: "border-primary/20 bg-primary/5 text-primary",
      backend: "border-secondary/25 bg-secondary/10 text-secondary",
      technology:
        "border-border bg-muted/70 font-mono text-[10px] text-muted-foreground",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

export function SemanticBadge({
  tone,
  className,
  ...props
}: React.ComponentProps<typeof Badge> &
  VariantProps<typeof semanticBadgeVariants>) {
  return (
    <Badge
      variant="outline"
      data-tone={tone}
      className={cn(semanticBadgeVariants({ tone }), className)}
      {...props}
    />
  );
}

