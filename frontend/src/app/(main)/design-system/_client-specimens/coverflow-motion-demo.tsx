"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useState } from "react"

import { Badge } from "@/components/ui/badge"

const projects = [
  { title: "StudyMate", cohort: "12기", tags: ["React", "Node.js"], gradient: "from-primary/60 to-chart-4/30" },
  { title: "CampusEats", cohort: "12기", tags: ["Next.js", "Supabase"], gradient: "from-secondary/60 to-primary/20" },
  { title: "ResumeBot", cohort: "11기", tags: ["Vue", "FastAPI"], gradient: "from-chart-1/50 to-secondary/25" },
  { title: "PickMe", cohort: "11기", tags: ["Socket", "NestJS"], gradient: "from-chart-4/60 to-chart-5/35" },
  { title: "GlowFit", cohort: "12기", tags: ["RN", "AI"], gradient: "from-primary/40 to-secondary/35" },
]

export function CoverflowMotionDemo() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [compact, setCompact] = useState(false)
  const count = projects.length

  useEffect(() => {
    if (paused) return

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % count)
    }, 3200)

    return () => window.clearInterval(interval)
  }, [paused, count])

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)")
    const update = () => setCompact(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  const getCardStyle = (index: number) => {
    if (compact && index !== activeIndex) {
      return {
        opacity: 0,
        transform: "translateX(0) scale(0.94)",
        zIndex: 0,
        pointerEvents: "none" as const,
      }
    }

    let offset = index - activeIndex
    if (offset < -count / 2) offset += count
    if (offset > count / 2) offset -= count

    const absOffset = Math.abs(offset)
    if (absOffset > 2) {
      return {
        opacity: 0,
        transform: `translateX(${offset * 110}%) scale(0.55) rotateY(0deg)`,
        zIndex: 0,
        pointerEvents: "none" as const,
      }
    }

    const translateX = offset * 56
    const scale = offset === 0 ? 1 : absOffset === 1 ? 0.84 : 0.68
    const rotateY = offset * -10

    return {
      opacity: 1,
      transform: `translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg)`,
      zIndex: 30 - absOffset * 10,
      pointerEvents: "auto" as const,
    }
  }

  return (
    <div
      className="relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-background px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-x-10 top-8 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
      <div className="relative h-[300px] w-full max-w-[300px]" style={{ perspective: "1200px", transformStyle: "preserve-3d" }}>
        {projects.map((project, index) => {
          const active = index === activeIndex
          return (
            <button
              key={project.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              style={{
                ...getCardStyle(index),
                transition: "transform var(--duration-slow) var(--ease-default), opacity var(--duration-slow) var(--ease-default), box-shadow var(--duration-normal) var(--ease-default)",
              }}
              className="group absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-card text-left elevation-2 focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 p-5">
                <Badge variant="secondary" className="mb-2 rounded-lg border-white/10 bg-white/15 text-[10px] text-white">
                  {project.cohort}
                </Badge>
                <h4 className="text-xl font-bold text-white">{project.title}</h4>
                <div className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-[var(--duration-slow)] ease-[var(--ease-default)] ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="mt-4 flex flex-wrap gap-1.5 overflow-hidden">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="rounded-lg border-white/15 bg-white/5 font-mono text-[10px] text-white/85">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
      <button
        type="button"
        onClick={() => setActiveIndex((current) => (current - 1 + count) % count)}
        className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/10 bg-card/80 p-2.5 text-white/70 backdrop-blur-md transition-colors duration-[var(--duration-fast)] hover:text-white focus-visible:ring-2 focus-visible:ring-ring/50 sm:left-5 sm:p-3"
        aria-label="이전 프로젝트"
      >
        <ChevronLeft className="size-4 sm:size-5" />
      </button>
      <button
        type="button"
        onClick={() => setActiveIndex((current) => (current + 1) % count)}
        className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/10 bg-card/80 p-2.5 text-white/70 backdrop-blur-md transition-colors duration-[var(--duration-fast)] hover:text-white focus-visible:ring-2 focus-visible:ring-ring/50 sm:right-5 sm:p-3"
        aria-label="다음 프로젝트"
      >
        <ChevronRight className="size-4 sm:size-5" />
      </button>
      <span className="absolute top-5 right-5 rounded-full border border-white/10 bg-black/25 px-3 py-1 font-mono text-[10px] text-muted-foreground">
        {paused ? "paused" : "auto"}
      </span>
    </div>
  )
}
