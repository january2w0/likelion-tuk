import * as React from 'react'

import { cn } from '@/lib/utils'

function Table({
  className,
  containerClassName,
  containerProps,
  ...props
}: React.ComponentProps<'table'> & {
  containerClassName?: string
  containerProps?: Omit<React.ComponentProps<'div'>, 'children'>
}) {
  const { className: containerPropsClassName, ...containerRestProps } = containerProps ?? {}

  return (
    <div
      data-slot="table-container"
      {...containerRestProps}
      className={cn(
        'relative w-full touch-pan-x overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch]',
        containerClassName,
        containerPropsClassName,
      )}
    >
      <table
        data-slot="table"
        className={cn(
          'w-full caption-bottom [font-size:var(--sys-type-body-size)] [font-weight:var(--sys-type-body-weight)] [line-height:var(--sys-type-body-leading)]',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return (
    <thead
      data-slot="table-header"
      className={cn('[&_tr]:border-b', className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot="table-body"
      className={cn('[&_tr:last-child]:border-0', className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        'bg-muted/50 border-t border-border [font-weight:var(--sys-type-ui-weight)] [&>tr]:last:border-b-0',
        className,
      )}
      {...props}
    />
  )
}

function TableRow({
  className,
  interactive = false,
  ...props
}: React.ComponentProps<'tr'> & { interactive?: boolean }) {
  return (
    <tr
      data-slot="table-row"
      data-interactive={interactive || undefined}
      className={cn(
        'border-b border-border data-[state=selected]:bg-muted',
        interactive &&
          'transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] hover:bg-muted/50 focus-within:bg-muted/50',
        className,
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        'text-foreground h-10 px-3 text-left align-middle [font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)] [line-height:var(--sys-type-ui-leading)] whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
        className,
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        'h-12 px-3 py-3 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
        className,
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<'caption'>) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        'border-t border-border px-3 py-3 text-muted-foreground text-left [font-size:var(--sys-type-meta-size)] [font-weight:var(--sys-type-body-weight)] [line-height:var(--sys-type-meta-leading)] text-pretty',
        className,
      )}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
