import { AuthDialogLiveTrigger } from "../_client-specimens/auth-dialog-live-trigger"
import { ComponentShowcase } from "../_components/component-showcase"

const authDialogUsage = `"use client"

import { useState } from "react"
import { AuthDialog } from "@/components/wiki/auth-dialog"

export function EditGate() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        편집하려면 로그인
      </button>
      <AuthDialog open={open} onOpenChange={setOpen} />
    </>
  )
}`

export function AuthDialogComponentSpecimen() {
  return (
    <section id="auth-dialog-component">
      <ComponentShowcase
        title="Wiki auth gate"
        preview={<AuthDialogLiveTrigger />}
        code={authDialogUsage}
      />
    </section>
  )
}
