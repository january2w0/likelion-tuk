"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const aboutItems = [
  {
    title: "국내 최대 규모 IT 창업 동아리에서 경험하는, 초대형 해커톤",
    highlight: "초대형 해커톤",
    description: "전국의 아기사자들이 모여 아이디어를 현실로 구현하는 대표 축제입니다.",
  },
  {
    title: "세계를 잇는, 멋대 글로벌 네트워크",
    highlight: "멋대 글로벌 네트워크",
    description: "다양한 대학의 인재들과 교류하며 시야를 넓히는 네트워크 경험입니다.",
  },
  {
    title: "연합 행사로 더 넓은 네트워킹, 더 큰 성장까지",
    highlight: "연합 행사",
    description: "다른 시선과 협업 속에서 새로운 도전과 깊은 성장을 경험합니다.",
  },
]

const activities = [
  { title: "주간 세션", tag: "교육 & 세션", tone: "from-primary/20 to-primary/5" },
  { title: "프로젝트", tag: "팀 프로젝트", tone: "from-secondary/20 to-secondary/5" },
  { title: "멘토링", tag: "현업 멘토링", tone: "from-chart-1/15 to-chart-1/5" },
  { title: "컨퍼런스", tag: "네트워킹", tone: "from-chart-4/15 to-chart-5/10" },
]

export function AccordionMotionDemo() {
  const [aboutIndex, setAboutIndex] = useState(2)
  const [activityIndex, setActivityIndex] = useState(1)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)]">
      <div className="grid gap-6 xl:grid-cols-2 xl:items-center">
        <div className="relative aspect-[1.35/1] overflow-hidden rounded-2xl border border-white/10 bg-card/75 elevation-1">
          <div className="absolute inset-0 bg-premium-mesh opacity-95 transition-transform duration-[var(--duration-slow)] ease-[var(--ease-default)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5">
            <Badge className="rounded-full bg-white/40 font-mono text-[10px] font-bold text-slate-900">
              {aboutItems[aboutIndex].highlight.toUpperCase()}
            </Badge>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {aboutItems.map((item, index) => {
            const active = aboutIndex === index
            const parts = item.title.split(item.highlight)
            return (
              <button key={item.title} type="button" onClick={() => setAboutIndex(index)} className="group cursor-pointer rounded-lg text-left focus-visible:ring-2 focus-visible:ring-ring/50">
                <div
                  className={cn(
                    "pl-5 transition-[border-color,padding] duration-[var(--duration-slow)] ease-[var(--ease-default)]",
                    active ? "border-l-2 border-primary" : "border-l-2 border-white/10 hover:border-white/30",
                  )}
                >
                  <h4 className={cn("mb-2 text-lg font-bold transition-colors duration-[var(--duration-normal)]", active ? "text-white" : "text-muted-foreground group-hover:text-foreground/80")}>
                    {parts[0]}
                    <span className={active ? "text-primary" : "text-muted-foreground/80"}>{item.highlight}</span>
                    {parts[1]}
                  </h4>
                  <div className={cn("grid overflow-hidden transition-[grid-template-rows,opacity] duration-[var(--duration-slow)] ease-[var(--ease-default)]", active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{item.description}</p>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex min-h-[280px] flex-col gap-3 xl:flex-row">
        {activities.map((activity, index) => {
          const active = activityIndex === index
          return (
            <button
              key={activity.title}
              type="button"
              onMouseEnter={() => setActivityIndex(index)}
              onFocus={() => setActivityIndex(index)}
              className={cn(
                "relative min-h-40 overflow-hidden rounded-2xl border border-white/10 bg-card/75 p-5 text-left transition-[border-color,opacity,flex] duration-[var(--duration-normal)] ease-[var(--ease-default)] focus-visible:ring-2 focus-visible:ring-ring/50",
                active ? "xl:flex-[1.8] border-secondary/25" : "xl:flex-[0.95] opacity-80",
              )}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br", activity.tone)} />
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative z-10 flex h-full flex-col justify-end">
                <Badge className="mb-3 w-fit rounded-full bg-white/15 text-[10px] text-white">{activity.tag}</Badge>
                <h4 className="text-xl font-bold text-white">{activity.title}</h4>
                <div className={cn("grid overflow-hidden transition-[grid-template-rows,opacity] duration-[var(--duration-slow)] ease-[var(--ease-default)]", active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <p className="mt-2 overflow-hidden text-sm leading-relaxed text-white/75">
                    기획자, 디자이너, 개발자가 하나의 팀을 이루어 실제 작동하는 서비스를 구현합니다.
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
