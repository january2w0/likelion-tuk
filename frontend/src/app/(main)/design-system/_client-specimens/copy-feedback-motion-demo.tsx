"use client"

import { Check, Copy } from "lucide-react"
import { useCallback, useState } from "react"

const code = `node --version
corepack enable
pnpm install
pnpm dev`

export function CopyFeedbackMotionDemo() {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    void navigator.clipboard.writeText(code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }, [])

  return (
    <div className="group overflow-hidden rounded-lg border border-white/[0.06] bg-[#10151d]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2">
        <span className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground/60">
          <span className="flex gap-1">
            <span className="size-1.5 rounded-full bg-red-400/70" />
            <span className="size-1.5 rounded-full bg-amber-400/70" />
            <span className="size-1.5 rounded-full bg-secondary/70" />
          </span>
          Terminal
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded text-[11px] text-muted-foreground/40 transition-colors duration-[var(--duration-fast)] hover:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/50"
          aria-label="터미널 명령어 복사"
        >
          {copied ? <Check className="size-3 text-secondary" /> : <Copy className="size-3" />}
          {copied ? "복사됨" : "복사"}
          <span className="sr-only" aria-live="polite">
            {copied ? "터미널 명령어가 복사되었습니다." : ""}
          </span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7]">
        <code>
          {code.split("\n").map((line, index) => (
            <span key={line} className="flex">
              <span className="inline-block w-8 shrink-0 pr-4 text-right text-muted-foreground/20">{index + 1}</span>
              <span className={copied ? "text-secondary transition-colors duration-[var(--duration-normal)]" : "text-muted-foreground/70 transition-colors duration-[var(--duration-normal)]"}>{line}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
