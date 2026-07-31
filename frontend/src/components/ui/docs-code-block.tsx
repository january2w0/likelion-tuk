"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type DocsCodeBlockProps = {
  code: string
  filename: string
  className?: string
}

export function DocsCodeBlock({ code, filename, className }: DocsCodeBlockProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle")
  const resetTimerRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
    }
  }, [])

  const copy = useCallback(async () => {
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
  }, [code])

  const copyLabel = copyState === "copied"
    ? "복사됨"
    : copyState === "error"
      ? "다시 시도"
      : "복사"

  return (
    <div
      className={cn(
        "group overflow-hidden rounded-[var(--sys-radius-workbench)] border border-[color-mix(in_oklab,var(--sys-rule-inverse)_58%,transparent)] bg-[var(--sys-workbench)] text-[var(--sys-ink-inverse)] [--accent:var(--sys-action-on-dark)] [--foreground:var(--sys-ink-inverse)] [--muted-foreground:var(--sys-ink-inverse-muted)] [--ring:var(--sys-focus-on-dark)]",
        className,
      )}
    >
      <div className="flex min-h-11 items-center justify-between gap-3 border-b border-[color-mix(in_oklab,var(--sys-rule-inverse)_58%,transparent)] px-3 py-1 sm:px-4">
        <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">
          {filename}
        </span>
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
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7]">
        <code className="block min-w-max">
          {code.split("\n").map((line, index) => (
            <span className="flex" key={`${index}-${line}`}>
              <span className="inline-block w-8 shrink-0 pr-4 text-right text-muted-foreground/60 select-none">
                {index + 1}
              </span>
              <span className="text-muted-foreground">{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
