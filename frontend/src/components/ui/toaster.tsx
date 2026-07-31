'use client'

import { Toast as ToastPrimitive } from '@base-ui/react/toast'

import { toastManager, type ToastData } from '@/hooks/use-toast'
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast'

export function Toaster() {
  return (
    <ToastProvider toastManager={toastManager} limit={1}>
      <ToastViewport>
        <ToastList />
      </ToastViewport>
    </ToastProvider>
  )
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager<ToastData>()

  return toasts.map((toast) => (
    <Toast key={toast.id} toast={toast} variant={toast.data?.variant}>
      <div className="grid gap-1">
        {toast.title && <ToastTitle />}
        {toast.description && <ToastDescription />}
      </div>
      {toast.data?.action}
      <ToastClose />
    </Toast>
  ))
}
