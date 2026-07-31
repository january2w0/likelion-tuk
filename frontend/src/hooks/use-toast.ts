'use client'

import { Toast as ToastPrimitive } from '@base-ui/react/toast'
import type { ToastManagerAddOptions } from '@base-ui/react/toast'

import type { ToastActionElement } from '@/components/ui/toast'

type ToastData = {
  action?: ToastActionElement
  variant?: 'default' | 'destructive'
}

type ToastOptions = Omit<
  ToastManagerAddOptions<ToastData>,
  'data' | 'id' | 'timeout' | 'type'
> & {
  action?: ToastActionElement
  duration?: number
  onOpenChange?: (open: boolean) => void
  variant?: ToastData['variant']
}

const toastManager = ToastPrimitive.createToastManager<ToastData>()

function toManagerOptions({
  action,
  duration,
  onClose,
  onOpenChange,
  variant = 'default',
  ...options
}: ToastOptions): ToastManagerAddOptions<ToastData> {
  return {
    ...options,
    data: { action, variant },
    onClose:
      onClose || onOpenChange
        ? () => {
            onClose?.()
            onOpenChange?.(false)
          }
        : undefined,
    timeout: duration,
    type: variant,
  }
}

function toast(options: ToastOptions) {
  const id = toastManager.add(toManagerOptions(options))
  let currentOptions = options

  return {
    id,
    dismiss: () => toastManager.close(id),
    update: (nextOptions: ToastOptions) => {
      currentOptions = { ...currentOptions, ...nextOptions }
      toastManager.update(id, toManagerOptions(currentOptions))
    },
  }
}

function useToast() {
  return {
    toast,
    dismiss: (toastId?: string) => toastManager.close(toastId),
  }
}

export { toast, toastManager, useToast }
export type { ToastData, ToastOptions }
