import { ComponentShowcase } from "../_components/component-showcase"
import { OverlayPreviewFrame } from "../_components/overlay-preview-frame"

const authDialogUsage = `"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AuthDialog } from "@/components/wiki/auth-dialog"

export function EditGate() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button type="button" onClick={() => setOpen(true)}>
        편집하려면 로그인
      </Button>
      <AuthDialog open={open} onOpenChange={setOpen} />
    </>
  )
}`

export function AuthDialogComponentSpecimen() {
  return (
    <section id="auth-dialog-component">
      <ComponentShowcase
        title="Wiki auth gate"
        preview={(
          <OverlayPreviewFrame
            src="/design-system-preview/auth-dialog"
            title="Wiki AuthDialog 실제 동작 미리보기"
          />
        )}
        code={authDialogUsage}
      />
    </section>
  )
}
