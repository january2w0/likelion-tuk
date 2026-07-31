import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[var(--sys-radius-control)] border px-2 [font-size:var(--sys-type-meta-size)] [font-weight:var(--sys-type-meta-weight)] [line-height:var(--sys-type-meta-leading)] whitespace-nowrap has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0 [a&]:touch-manipulation [a&]:[-webkit-tap-highlight-color:transparent] [a&]:transition-[background-color,border-color,color,outline-color] [a&]:duration-[var(--sys-motion-fast)] [a&]:ease-[var(--sys-ease-standard)] focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90',
        secondary:
          'border-[color-mix(in_oklab,var(--secondary)_42%,var(--border))] bg-[color-mix(in_oklab,var(--secondary)_16%,transparent)] text-foreground [a&]:hover:border-[color-mix(in_oklab,var(--secondary)_62%,var(--border))] [a&]:hover:bg-[color-mix(in_oklab,var(--secondary)_24%,transparent)]',
        destructive:
          'border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 dark:bg-destructive/60',
        outline:
          'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground',
        neutral:
          'border-[var(--border)] bg-transparent text-[var(--foreground)] [a&]:hover:bg-[color-mix(in_oklab,var(--accent)_24%,transparent)]',
        information:
          'border-[color-mix(in_oklab,var(--status-information,var(--sys-information))_34%,transparent)] bg-[color-mix(in_oklab,var(--status-information,var(--sys-information))_11%,transparent)] text-[var(--status-information,var(--sys-information))] [a&]:hover:bg-[color-mix(in_oklab,var(--status-information,var(--sys-information))_17%,transparent)]',
        positive:
          'border-[color-mix(in_oklab,var(--status-positive,var(--sys-positive))_34%,transparent)] bg-[color-mix(in_oklab,var(--status-positive,var(--sys-positive))_11%,transparent)] text-[var(--status-positive,var(--sys-positive))] [a&]:hover:bg-[color-mix(in_oklab,var(--status-positive,var(--sys-positive))_17%,transparent)]',
        warning:
          'border-[color-mix(in_oklab,var(--status-warning,var(--sys-warning))_38%,transparent)] bg-[color-mix(in_oklab,var(--status-warning,var(--sys-warning))_12%,transparent)] text-[var(--status-warning,var(--sys-warning))] [a&]:hover:bg-[color-mix(in_oklab,var(--status-warning,var(--sys-warning))_18%,transparent)]',
        danger:
          'border-[color-mix(in_oklab,var(--status-danger,var(--sys-danger))_38%,transparent)] bg-[color-mix(in_oklab,var(--status-danger,var(--sys-danger))_12%,transparent)] text-[var(--status-danger,var(--sys-danger))] [a&]:hover:bg-[color-mix(in_oklab,var(--status-danger,var(--sys-danger))_18%,transparent)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Badge({
  className,
  variant,
  render,
  ...props
}: useRender.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      { className: cn(badgeVariants({ variant }), className) },
      props,
    ),
    render,
    state: { slot: 'badge' },
  })
}

export { Badge, badgeVariants }
