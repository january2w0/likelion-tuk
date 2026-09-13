import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 touch-manipulation cursor-pointer items-center justify-center rounded-[var(--sys-radius-control)] border border-transparent bg-clip-padding [font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)] [line-height:var(--sys-type-ui-leading)] whitespace-nowrap transition-[background-color,border-color,color,box-shadow,outline-color,opacity,transform] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] outline-none select-none [-webkit-tap-highlight-color:transparent] focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transform-none motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-70 aria-busy:cursor-wait! aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] hover:border-[var(--sys-action-hover)] hover:bg-[var(--sys-action-hover)]",
        outline:
          "border-[var(--border)] bg-transparent text-[var(--foreground)] no-underline hover:border-[color-mix(in_oklab,var(--primary)_60%,var(--border))] hover:bg-[color-mix(in_oklab,var(--accent)_20%,transparent)] hover:text-[var(--foreground)] aria-expanded:bg-[color-mix(in_oklab,var(--accent)_20%,transparent)] aria-expanded:text-[var(--foreground)]",
        secondary:
          "border-[color-mix(in_oklab,var(--secondary)_42%,var(--border))] bg-[color-mix(in_oklab,var(--secondary)_12%,transparent)] text-[var(--foreground)] no-underline hover:border-[color-mix(in_oklab,var(--secondary)_62%,var(--border))] hover:bg-[color-mix(in_oklab,var(--secondary)_20%,transparent)] hover:text-[var(--foreground)] aria-expanded:border-[color-mix(in_oklab,var(--secondary)_62%,var(--border))] aria-expanded:bg-[color-mix(in_oklab,var(--secondary)_20%,transparent)] aria-expanded:text-[var(--foreground)]",
        ghost:
          "border-transparent bg-transparent text-muted-foreground no-underline shadow-none hover:border-transparent hover:bg-[color-mix(in_oklab,var(--accent)_34%,transparent)] hover:text-[var(--foreground)] hover:no-underline aria-expanded:bg-[color-mix(in_oklab,var(--accent)_34%,transparent)] aria-expanded:text-[var(--foreground)]",
        destructive:
          "border-[color-mix(in_oklab,var(--destructive)_36%,var(--border))] bg-[color-mix(in_oklab,var(--destructive)_14%,transparent)] text-destructive hover:border-[color-mix(in_oklab,var(--destructive)_58%,var(--border))] hover:bg-[color-mix(in_oklab,var(--destructive)_22%,transparent)] focus-visible:border-destructive/40 focus-visible:outline-destructive",
      },
      size: {
        default:
          "h-[var(--sys-control-md)] gap-2 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-[var(--sys-control-xs)] gap-1 px-2 [font-size:.75rem] [font-weight:600] [line-height:1rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-[var(--sys-control-sm)] gap-[var(--sys-space-1-5)] px-3 [font-size:.8125rem] [font-weight:600] [line-height:1rem] has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        touch: "h-[var(--sys-control-touch)] gap-2 px-5 [font-size:.9375rem] [font-weight:600] [line-height:1.25rem] has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-[var(--sys-control-md)]",
        "icon-xs":
          "size-[var(--sys-control-xs)] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-[var(--sys-control-sm)] [&_svg:not([class*='size-'])]:size-3.5",
        "icon-touch": "size-[var(--sys-control-touch)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  loading = false,
  loadingLabel,
  disabled,
  focusableWhenDisabled,
  children,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & {
  loading?: boolean;
  loadingLabel?: string;
}) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled ?? (loading || undefined)}
      aria-busy={loading || props["aria-busy"]}
    >
      {loadingLabel ? (
        <span className="inline-grid items-center justify-items-center gap-[inherit]">
          <span className={cn("inline-flex items-center justify-center gap-[inherit] [grid-area:1/1]", loading && "invisible")} aria-hidden={loading || undefined}>
            {children}
          </span>
          <span className={cn("[grid-area:1/1]", !loading && "invisible")} aria-hidden={!loading || undefined}>
            {loadingLabel}
          </span>
        </span>
      ) : children}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };


