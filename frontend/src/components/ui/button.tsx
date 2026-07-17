import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap outline-none select-none transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-[var(--duration-fast)] ease-[var(--ease-default)] active:not-aria-[haspopup]:scale-[var(--scale-press)] disabled:pointer-events-none disabled:opacity-50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] hover:border-[color-mix(in_oklab,var(--primary)_88%,var(--foreground))] hover:bg-[color-mix(in_oklab,var(--primary)_88%,var(--foreground))] hover:shadow-[0_10px_22px_-20px_color-mix(in_oklab,var(--primary)_55%,transparent)]",
        outline:
          "border-[var(--border)] bg-transparent text-[var(--foreground)] no-underline hover:border-[color-mix(in_oklab,var(--primary)_60%,var(--border))] hover:bg-[color-mix(in_oklab,var(--accent)_20%,transparent)] hover:text-[var(--foreground)] aria-expanded:bg-[color-mix(in_oklab,var(--accent)_20%,transparent)] aria-expanded:text-[var(--foreground)]",
        secondary:
          "border-[var(--secondary)] bg-[var(--secondary)] text-[var(--secondary-foreground)] no-underline hover:border-[color-mix(in_oklab,var(--secondary)_88%,var(--foreground))] hover:bg-[color-mix(in_oklab,var(--secondary)_88%,var(--foreground))] hover:text-[var(--secondary-foreground)] aria-expanded:bg-[color-mix(in_oklab,var(--secondary)_88%,var(--foreground))] aria-expanded:text-[var(--secondary-foreground)]",
        ghost:
          "border-transparent bg-transparent text-muted-foreground no-underline shadow-none hover:border-transparent hover:bg-[color-mix(in_oklab,var(--accent)_34%,transparent)] hover:text-[var(--foreground)] hover:no-underline aria-expanded:bg-[color-mix(in_oklab,var(--accent)_34%,transparent)] aria-expanded:text-[var(--foreground)]",
        destructive:
          "border-[color-mix(in_oklab,var(--destructive)_36%,var(--border))] bg-[color-mix(in_oklab,var(--destructive)_14%,transparent)] text-destructive hover:border-[color-mix(in_oklab,var(--destructive)_58%,var(--border))] hover:bg-[color-mix(in_oklab,var(--destructive)_22%,transparent)] focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
        premium:
          "group relative overflow-hidden rounded-xl border-white/30 bg-premium-mesh font-semibold text-slate-900 duration-500 hover:-translate-y-1 hover:border-white/50 hover:brightness-110 hover:shadow-[0_0_24px_oklch(0.88_0.07_205/0.4),0_0_40px_oklch(0.78_0.23_220/0.2)]",
        path:
          "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] hover:border-[color-mix(in_oklab,var(--primary)_88%,var(--foreground))] hover:bg-[color-mix(in_oklab,var(--primary)_88%,var(--foreground))] hover:shadow-[0_10px_22px_-20px_color-mix(in_oklab,var(--primary)_55%,transparent)]",
        "path-secondary":
          "border-[var(--border)] bg-transparent text-[var(--foreground)] hover:border-[color-mix(in_oklab,var(--primary)_36%,var(--border))] hover:bg-[color-mix(in_oklab,var(--accent)_44%,transparent)]",
      },
      size: {
        default:
          "h-9 gap-2 px-4 py-2 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs font-medium in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3 in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 gap-2 px-6 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-9",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-10",
        path: "h-[44px] gap-2 rounded-[var(--radius-md)] px-[18px] text-[15px] font-semibold leading-5",
        "path-sm": "h-[34px] gap-2 rounded-[var(--radius-md)] px-3 text-[13px] font-medium leading-5",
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
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };


