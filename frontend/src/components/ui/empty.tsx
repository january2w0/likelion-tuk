import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const emptyVariants = cva(
  "group/empty flex min-w-0 flex-1 flex-col justify-center rounded-[var(--sys-radius-surface)]",
  {
    variants: {
      size: {
        default: "gap-6 p-6 md:p-12",
        compact: "gap-4 p-6",
      },
      align: {
        center: "items-center text-center",
        start: "items-start text-left",
      },
    },
    defaultVariants: {
      size: "default",
      align: "center",
    },
  },
);

function Empty({
  className,
  size = "default",
  align = "center",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyVariants>) {
  return (
    <div
      data-slot="empty"
      data-size={size}
      data-align={align}
      className={cn(emptyVariants({ size, align }), className)}
      {...props}
    />
  );
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        "flex max-w-sm min-w-0 flex-col items-center gap-2 text-center group-data-[align=start]/empty:items-start group-data-[align=start]/empty:text-left",
        className,
      )}
      {...props}
    />
  );
}

const emptyMediaVariants = cva(
  "flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "flex size-10 shrink-0 items-center justify-center rounded-[var(--sys-radius-control)] border [&_svg:not([class*='size-'])]:size-6",
      },
      tone: {
        default: "text-primary",
        neutral: "text-muted-foreground",
        danger: "text-destructive",
      },
    },
    compoundVariants: [
      { variant: "icon", tone: "default", className: "border-[color-mix(in_oklab,var(--primary)_30%,var(--border))] bg-[color-mix(in_oklab,var(--primary)_8%,transparent)]" },
      { variant: "icon", tone: "neutral", className: "border-border bg-[color-mix(in_oklab,var(--input)_28%,transparent)]" },
      { variant: "icon", tone: "danger", className: "border-[color-mix(in_oklab,var(--destructive)_34%,var(--border))] bg-[color-mix(in_oklab,var(--destructive)_8%,transparent)]" },
    ],
    defaultVariants: {
      variant: "default",
      tone: "default",
    },
  },
);

function EmptyMedia({
  className,
  variant = "default",
  tone = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      data-tone={tone}
      className={cn(emptyMediaVariants({ variant, tone, className }))}
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        "[font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)] [letter-spacing:var(--sys-type-heading-tracking)] text-balance",
        className,
      )}
      {...props}
    />
  );
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={cn(
        "text-muted-foreground [&>a:hover]:text-primary [font-size:var(--sys-type-body-size)] [font-weight:var(--sys-type-body-weight)] [line-height:var(--sys-type-body-leading)] text-pretty [&>a]:underline [&>a]:underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-2 text-balance group-data-[align=start]/empty:items-start",
        className,
      )}
      {...props}
    />
  );
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
  emptyVariants,
};
