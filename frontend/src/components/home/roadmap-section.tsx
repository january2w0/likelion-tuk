"use client"

import { CalendarDays, Users, Trophy, Presentation, PartyPopper, GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"

const roadmapItems = [
  {
    month: "3월",
    title: "신입 모집",
    description: "13기 아기사자 모집 및 OT",
    icon: Users,
    gradient: "from-primary to-primary",
  },
  {
    month: "4-5월",
    title: "정규 세션",
    description: "트랙별 기초 교육 진행",
    icon: CalendarDays,
    gradient: "from-primary to-secondary",
  },
  {
    month: "6월",
    title: "아이디어톤",
    description: "서비스 아이디어 기획 경진대회",
    icon: Presentation,
    gradient: "from-secondary to-secondary",
  },
  {
    month: "7-8월",
    title: "해커톤",
    description: "집중 개발 및 팀 프로젝트",
    icon: Trophy,
    gradient: "from-secondary to-primary",
  },
  {
    month: "11월",
    title: "데모데이",
    description: "최종 프로젝트 발표회",
    icon: PartyPopper,
    gradient: "from-primary to-secondary",
  },
  {
    month: "12월",
    title: "수료식",
    description: "한 해의 마무리와 네트워킹",
    icon: GraduationCap,
    gradient: "from-secondary to-primary",
  },
]

export function RoadmapSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            연간 <span className="gradient-text">로드맵</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            1년간의 여정을 함께 합니다
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary hidden md:block" />

          <div className="flex flex-col gap-8 md:gap-0">
            {roadmapItems.map((item, index) => (
              <div
                key={item.title}
                className={cn(
                  "relative flex items-center gap-8 md:gap-0",
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Content Card */}
                <div className={cn("flex-1", index % 2 === 0 ? "md:pr-12" : "md:pl-12")}>
                  <div
                    className={cn(
                      "p-6 rounded-2xl glass hover:glow-orange transition-all duration-300",
                      index % 2 === 0 ? "md:text-right" : "md:text-left"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r text-primary-foreground mb-3",
                        item.gradient
                      )}
                    >
                      {item.month}
                    </span>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 size-12 rounded-full bg-background border-2 border-border items-center justify-center z-10">
                  <div className={cn("size-8 rounded-full bg-gradient-to-br flex items-center justify-center", item.gradient)}>
                    <item.icon className="size-4 text-primary-foreground" />
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
