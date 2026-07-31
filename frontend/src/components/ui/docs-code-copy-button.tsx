"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"

export function DocsCodeCopyButton({
  code,
  filename,
}: {
  code: string
  filename: string
}) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle")
  const resetTimerRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
    }
  }, [])

  async function copy() {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
    }

    try {
      await navigator.clipboard.writeText(code)
      setCopyState("copied")
    } catch {
      setCopyState("error")
    }

    resetTimerRef.current = window.setTimeout(() => {
      resetTimerRef.current = null
      setCopyState("idle")
    }, 1600)
  }

  const copyLabel = copyState === "copied"
    ? "복사됨"
    : copyState === "error"
      ? "복사 실패 · 다시 시도"
      : "복사"

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="min-h-11 sm:min-h-8"
      onClick={copy}
      aria-label={`${filename} 코드 ${copyLabel}`}
    >
      {copyState === "copied"
        ? <Check data-icon="inline-start" aria-hidden="true" />
        : <Copy data-icon="inline-start" aria-hidden="true" />}
      <span aria-live="polite">{copyLabel}</span>
    </Button>
  )
}
