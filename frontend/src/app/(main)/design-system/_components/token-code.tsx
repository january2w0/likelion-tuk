"use client"

import { Check, Copy } from "lucide-react"
import { useCallback, useState } from "react"

import { cn } from "@/lib/utils"

export function TokenCode({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    void navigator.clipboard.writeText(children)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }, [children])

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex min-w-0 items-center gap-1 rounded border border-border bg-muted/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/25 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50",
        copied && "animate-copy-success",
      )}
      title="클릭하여 복사"
      aria-label={`${children} 토큰 복사`}
    >
      {children}
      {copied ? <Check className="size-3 text-secondary" /> : <Copy className="size-3 opacity-50" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "복사되었습니다." : ""}
      </span>
    </button>
  )
}
