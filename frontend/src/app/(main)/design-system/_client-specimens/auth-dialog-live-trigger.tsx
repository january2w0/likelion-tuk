"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { AuthDialog } from "@/components/wiki/auth-dialog"

export function AuthDialogLiveTrigger() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button type="button" onClick={() => setOpen(true)}>
        실제 AuthDialog 열기
      </Button>
      <AuthDialog open={open} onOpenChange={setOpen} />
    </>
  )
}
