"use client"

import { useCallback, useState } from "react"
import { Check, Copy } from "lucide-react"

import { cn } from "@/lib/utils"

type DocsCodeBlockProps = {
  code: string
  filename: string
  className?: string
}

export function DocsCodeBlock({ code, filename, className }: DocsCodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }, [code])

  return (
    <div
      className={cn(
        "group overflow-hidden rounded-lg border border-white/[0.06] bg-[#10151d]",
        className,
      )}
    >
      <div className="flex min-h-10 items-center justify-between border-b border-white/[0.06] px-4 py-2">
        <span className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground/60">
          <span className="flex gap-1" aria-hidden="true">
            <span className="size-1.5 rounded-full bg-red-400/70" />
            <span className="size-1.5 rounded-full bg-amber-400/70" />
            <span className="size-1.5 rounded-full bg-secondary/70" />
          </span>
          {filename}
        </span>
        <button
          type="button"
          className="flex items-center gap-1.5 text-[11px] text-muted-foreground/50 transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          onClick={copy}
          aria-label={`${filename} 코드 복사`}
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? "복사됨" : "복사"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7]">
        <code className="block min-w-max">
          {code.split("\n").map((line, index) => (
            <span className="flex" key={`${index}-${line}`}>
              <span className="inline-block w-8 shrink-0 pr-4 text-right text-muted-foreground/20 select-none">
                {index + 1}
              </span>
              <span className="text-muted-foreground/70">{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
