"use client"

import { ChevronLeft, ChevronRight, ImageIcon, X } from "lucide-react"
import { useState } from "react"

const slides = [
  { title: "중앙 해커톤 현장", category: "해커톤", gradient: "from-primary/70 to-chart-4/35" },
  { title: "연합 세션 발표", category: "세션", gradient: "from-secondary/70 to-primary/25" },
  { title: "네트워킹 데이", category: "네트워킹", gradient: "from-chart-1/50 to-secondary/30" },
]

export function CarouselModalMotionDemo() {
  const [open, setOpen] = useState(true)
  const [index, setIndex] = useState(0)
  const active = slides[index]

  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-white/5 bg-background p-5">
      <div className="grid gap-4 sm:grid-cols-3">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => {
              setIndex(slideIndex)
              setOpen(true)
            }}
            className="group text-left focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/5 bg-card elevation-1">
              <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} />
              <div className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-white/[0.04]" />
              <div className="absolute top-3 left-3 flex size-8 items-center justify-center rounded-lg border border-white/15 bg-black/35 text-white backdrop-blur-md">
                <ImageIcon className="size-3.5" />
              </div>
              <div className="absolute right-3 bottom-3 rounded-full bg-black/45 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-md">
                {slide.category}
              </div>
            </div>
            <h4 className="mt-3 font-bold text-white transition-colors duration-[var(--duration-fast)] group-hover:text-primary">{slide.title}</h4>
            <p className="text-sm text-muted-foreground">{slide.category}</p>
          </button>
        ))}
      </div>

      {open && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[3px]">
          <div className="relative flex w-full max-w-[560px] animate-modal-scale flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_20px_44px_rgba(0,0,0,0.42)]">
            <button type="button" onClick={() => setOpen(false)} className="absolute top-4 right-4 z-50 rounded-full bg-black/40 p-2.5 text-white transition-[background-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-default)] active:scale-90 focus-visible:ring-2 focus-visible:ring-ring/50" aria-label="닫기">
              <X className="size-4" />
            </button>

            <div className="relative aspect-[16/10] overflow-hidden bg-black">
              <div className={`absolute inset-0 bg-gradient-to-br ${active.gradient} transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-default)]`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />
              <button
                type="button"
                onClick={() => setIndex((current) => (current - 1 + slides.length) % slides.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white transition-colors duration-[var(--duration-fast)] ease-[var(--ease-default)] hover:bg-black/55 focus-visible:ring-2 focus-visible:ring-ring/50"
                aria-label="이전 이미지"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((current) => (current + 1) % slides.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white transition-colors duration-[var(--duration-fast)] ease-[var(--ease-default)] hover:bg-black/55 focus-visible:ring-2 focus-visible:ring-ring/50"
                aria-label="다음 이미지"
              >
                <ChevronRight className="size-5" />
              </button>
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                {slides.map((slide, dotIndex) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => setIndex(dotIndex)}
                    className={dotIndex === index ? "h-1.5 w-6 rounded-full bg-white transition-[background-color,width] duration-[var(--duration-normal)] ease-[var(--ease-default)] focus-visible:ring-2 focus-visible:ring-ring/50" : "size-1.5 rounded-full bg-white/40 transition-colors duration-[var(--duration-normal)] ease-[var(--ease-default)] hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-ring/50"}
                    aria-label={`${dotIndex + 1}번 이미지`}
                  />
                ))}
              </div>
              <div className="absolute right-4 bottom-4 rounded-md bg-black/55 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                {index + 1} / {slides.length}
              </div>
            </div>

            <div className="flex flex-col bg-white p-8">
              <div className="mb-3.5 flex flex-wrap gap-2">
                <span className="rounded-md bg-[#3b82f6]/10 px-2.5 py-1 text-[10px] font-semibold text-[#3b82f6]">2026-1</span>
                <span className="rounded-md bg-gray-100 px-2.5 py-1 text-[10px] font-bold text-gray-600">{active.category}</span>
              </div>
              <h3 className="mb-2.5 text-2xl font-bold leading-tight text-gray-900">{active.title}</h3>
              <p className="text-[13.5px] font-medium leading-relaxed text-gray-600">활동 기록 모달의 이미지 전환, dot navigation, scale entrance를 검수합니다.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
