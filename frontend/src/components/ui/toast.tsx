'use client'

import * as React from 'react'
import { Toast as ToastPrimitives } from '@base-ui/react/toast'
import { cva, type VariantProps } from 'class-variance-authority'
import { X } from 'lucide-react'

import { cn } from '@/lib/utils'

function ToastProvider({ ...props }: ToastPrimitives.Provider.Props) {
  return <ToastPrimitives.Provider data-slot="toast-provider" {...props} />
}

function ToastViewport({ className, ...props }: ToastPrimitives.Viewport.Props) {
  return (
    <ToastPrimitives.Portal data-slot="toast-portal">
      <ToastPrimitives.Viewport
        data-slot="toast-viewport"
        className={cn(
          'pointer-events-none fixed right-4 bottom-4 z-[100] w-[calc(100%-2rem)] max-w-[420px] outline-none',
          className,
        )}
        {...props}
      />
    </ToastPrimitives.Portal>
  )
}

const toastVariants = cva(
  "group pointer-events-auto absolute right-0 bottom-0 flex w-full origin-bottom items-center justify-between gap-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-[transform,opacity,background-color,border-color,color] duration-[var(--sys-motion-state)] ease-[var(--sys-ease-standard)] [--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))] data-limited:opacity-0 data-starting-style:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-expanded:data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-expanded:data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
  {
    variants: {
      variant: {
        default: 'border bg-background text-foreground',
        destructive:
          'destructive group border-destructive bg-destructive text-destructive-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Toast({
  className,
  variant,
  children,
  ...props
}: ToastPrimitives.Root.Props & VariantProps<typeof toastVariants>) {
  return (
    <ToastPrimitives.Root
      data-slot="toast"
      className={cn(toastVariants({ variant }), className)}
      {...props}
    >
      <ToastPrimitives.Content data-slot="toast-content" className="contents">
        {children}
      </ToastPrimitives.Content>
    </ToastPrimitives.Root>
  )
}

function ToastAction({
  className,
  altText,
  ...props
}: ToastPrimitives.Action.Props & { altText?: string }) {
  return (
    <ToastPrimitives.Action
      data-slot="toast-action"
      aria-label={altText}
      className={cn(
        'inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium transition-[background-color,border-color,color,outline-color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus-visible:outline-destructive',
        className,
      )}
      {...props}
    />
  )
}

function ToastClose({ className, ...props }: ToastPrimitives.Close.Props) {
  return (
    <ToastPrimitives.Close
      data-slot="toast-close"
      aria-label="알림 닫기"
      className={cn(
        'absolute right-2 top-2 cursor-pointer rounded-md p-1 text-foreground/50 opacity-0 transition-opacity duration-[var(--sys-motion-fast)] hover:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus-visible:outline-red-400',
        className,
      )}
      {...props}
    >
      <X className="h-4 w-4" />
    </ToastPrimitives.Close>
  )
}

function ToastTitle({ className, ...props }: ToastPrimitives.Title.Props) {
  return <ToastPrimitives.Title
    data-slot="toast-title"
    className={cn('text-sm font-semibold', className)}
    {...props}
  />
}

function ToastDescription({ className, ...props }: ToastPrimitives.Description.Props) {
  return <ToastPrimitives.Description
    data-slot="toast-description"
    className={cn('text-sm opacity-90', className)}
    {...props}
  />
}

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>

type ToastActionElement = React.ReactElement<typeof ToastAction>

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
}
