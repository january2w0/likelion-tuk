"use client"

import { useEffect, useState } from "react"

export function HeroTypingMotionDemo() {
  const fullText = "우리의 코드가 답이 되는 순간"
  const [typedText, setTypedText] = useState("")

  useEffect(() => {
    let index = 0
    const interval = window.setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index += 1
        return
      }

      window.clearInterval(interval)
    }, 95)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-background px-5 py-10 text-center sm:px-8 sm:py-12">
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-4">
        <h3 className="max-w-[14ch] break-keep text-3xl font-bold leading-tight text-white text-balance sm:max-w-none sm:text-5xl">
          상상을 현실로 구현하여
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-primary sm:text-base">
          <span>멋쟁이사자처럼</span>
          <span className="flex size-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground sm:size-7 sm:text-xs">L</span>
          <span>한국공학대학교</span>
        </div>
        <p className="min-h-[1.2em] max-w-[12ch] break-keep text-3xl font-bold leading-tight text-primary text-balance sm:max-w-none sm:text-5xl">
          {typedText}
          <span className="ds-caret ml-1 text-primary">|</span>
        </p>
      </div>
    </div>
  )
}
