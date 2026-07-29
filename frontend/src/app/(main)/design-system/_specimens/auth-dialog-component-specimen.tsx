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
        index="U-03"
        title="Wiki auth dialog"
        description="WikiEditor가 직접 import하는 인증 Dialog입니다. 입력, 오류, 로딩과 제출 흐름까지 production source를 그대로 엽니다."
        status="IN USE"
        source="AuthDialog"
        origin="@/components/wiki/auth-dialog.tsx"
        contract="open contract · 학번 입력 · 오류 · 로딩 · 인증 제출"
        preview={<AuthDialogLiveTrigger />}
        code={authDialogUsage}
      />
    </section>
  )
}
