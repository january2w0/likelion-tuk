import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  Handshake,
  Rocket,
  Sparkles,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const aboutItems = [
  {
    title: "한국공학대 학생이 직접 설계하는, 12주 제품 빌드업",
    highlight: "12주 제품 빌드업",
    description: "세션에서 배운 내용을 팀 프로젝트로 연결하고, 운영진 리뷰를 거쳐 데모데이까지 완성합니다.",
  },
  {
    title: "기획자와 개발자가 같은 테이블에서 만드는, 팀 프로젝트",
    highlight: "팀 프로젝트",
    description: "아이디어 제안, 역할 분배, 스프린트, 회고를 한 화면에서 따라갈 수 있는 운영 흐름을 만듭니다.",
  },
  {
    title: "캠퍼스 안팎의 기록을 남기는, 활동 아카이브",
    highlight: "활동 아카이브",
    description: "세션 자료, 사진, 난이도, 멘토 피드백, 산출물을 다음 기수가 다시 사용할 수 있게 보관합니다.",
  },
]

const activities = [
  { title: "화요일 세션", tag: "세션 자료", metric: "매주 19:00", tone: "from-primary/20 to-primary/5", icon: BookOpen },
  { title: "팀 프로젝트", tag: "산출물 리뷰", metric: "8개 팀", tone: "from-secondary/20 to-secondary/5", icon: Rocket },
  { title: "운영진 피드백", tag: "멘토링", metric: "PR · 발표", tone: "from-chart-1/15 to-chart-1/5", icon: Sparkles },
  { title: "캠퍼스 데모데이", tag: "활동 기록", metric: "11월", tone: "from-chart-4/15 to-chart-5/10", icon: Handshake },
]

const timelineItems = [
  { month: "2월", label: "14기 모집", className: "bg-primary/5 border-primary/15 text-sky-100" },
  { month: "3월", label: "OT · 팀 빌딩", className: "bg-secondary/5 border-secondary/15 text-teal-100", span: "sm:col-span-2" },
  { month: "7월", label: "해커톤", className: "bg-[var(--chart-4)]/10 border-[var(--chart-4)]/15 text-cyan-100" },
  { month: "11월", label: "데모데이", className: "bg-secondary/5 border-secondary/15 text-teal-100", span: "sm:col-span-2" },
]

const heroSignals = [
  { label: "14기 모집", value: "지원서 오픈", tone: "border-primary/20 bg-primary/10 text-sky-100" },
  { label: "정규 세션", value: "화요일 19:00", tone: "border-secondary/20 bg-secondary/10 text-teal-100" },
  { label: "데모데이", value: "프로젝트 전시", tone: "border-[var(--chart-4)]/20 bg-[var(--chart-4)]/10 text-cyan-100" },
]

const waveLines = [
  "top-[56%] left-[-12%] h-24 w-[124%] rotate-[-2deg] border-primary/35 opacity-90",
  "top-[62%] left-[-10%] h-28 w-[118%] rotate-[2deg] border-secondary/25 opacity-75",
  "top-[69%] left-[-16%] h-32 w-[132%] rotate-[-4deg] border-cyan-200/18 opacity-70",
]

export function HomePatternSpecimen() {
  return (
    <section>
      <SectionHeader title="홈 화면 패턴" id="home-patterns" index="L-02" eyebrow="lab" />
      <div className="grid gap-6">
        <SpecimenFrame
          title="홈 히어로 타입"
          description="실제 홈의 중앙 타이포 lockup과 WebGL wave 배경을 유지하면서, 활동 상태 단서와 줄바꿈 안정성을 보강한 hero specimen입니다."
          tokens={["HeroSection", "WaveBackground", "brand-lockup"]}
        >
          <div className="relative min-h-[560px] overflow-hidden rounded-2xl border border-white/5 bg-[#08090d] px-5 py-12 text-center sm:px-8 sm:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(14,165,233,0.24),transparent_35%),linear-gradient(180deg,rgba(8,9,13,0.2),rgba(8,9,13,0.94)_88%)]" />
            <div className="absolute inset-x-0 bottom-0 h-[64%] bg-[linear-gradient(180deg,transparent,rgba(0,102,204,0.08)_38%,rgba(103,232,249,0.08))]" />
            {waveLines.map((line) => (
              <div key={line} className={cn("absolute rounded-[50%] border-t", line)} />
            ))}
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />
            <div className="absolute left-1/2 top-[58%] h-px w-[74%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

            <div className="relative z-10 mx-auto flex min-h-[460px] max-w-5xl flex-col items-center justify-center gap-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.045] px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-[0_20px_60px_-48px_rgba(14,165,233,0.8)]">
                <span className="size-1.5 rounded-full bg-secondary shadow-[0_0_16px_rgba(20,184,166,0.8)]" />
                Wave 배경 유지 · 실제 홈 기준
              </div>

              <h3 className="flex flex-col items-center justify-center gap-4 text-[clamp(2.6rem,7vw,5.8rem)] font-extrabold leading-[1.03] text-white text-balance sm:leading-none">
                <span className="block break-keep leading-[1.03]">상상을 현실로 구현하여</span>
                <span className="flex flex-wrap items-center justify-center gap-2 text-base font-bold uppercase leading-normal text-primary sm:text-xl md:text-2xl">
                  <span>멋쟁이사자처럼</span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-[0_0_24px_rgba(14,165,233,0.38)]">
                    L
                  </span>
                  <span>한국공학대학교</span>
                </span>
                <span className="gradient-text block min-h-[1.1em] break-keep leading-none">
                  우리의 코드가 답이 되는 순간
                  <span className="ds-caret ml-1 text-primary">|</span>
                </span>
              </h3>

              <div className="grid w-full max-w-3xl gap-2 sm:grid-cols-3">
                {heroSignals.map((signal) => (
                  <div key={signal.label} className={cn("rounded-xl border px-3 py-2.5 text-left backdrop-blur-sm", signal.tone)}>
                    <p className="text-[11px] font-semibold opacity-70">{signal.label}</p>
                    <p className="mt-1 text-sm font-bold">{signal.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SpecimenFrame>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)]">
          <SpecimenFrame
            title="소개 아코디언"
            description="세션 기록 프레임과 세로 아코디언을 한 세트로 쓰는 소개 섹션 패턴입니다."
            tokens={["AboutSection", "session-record", "accordion"]}
          >
            <div className="grid gap-6 xl:grid-cols-2 xl:items-center">
              <div className="relative aspect-[1.35/1] overflow-hidden rounded-2xl border border-white/10 bg-[#0b121b] p-4 elevation-1">
                <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(14,165,233,0.14),transparent_38%,rgba(20,184,166,0.12))]" />
                <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <Badge className="rounded-full border-white/10 bg-white/10 text-[10px] font-semibold text-white">세션 현장 기록</Badge>
                    <span className="font-mono text-[10px] font-semibold text-white/45">2026.04.14</span>
                  </div>
                  <div className="grid flex-1 grid-cols-[1fr_0.78fr] gap-3">
                    <div className="flex flex-col justify-end rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                      <div className="mb-4 flex gap-2">
                        {["FE", "BE", "PM"].map((track) => (
                          <span key={track} className="rounded-full bg-white/10 px-2 py-1 font-mono text-[10px] font-semibold text-white/70">
                            {track}
                          </span>
                        ))}
                      </div>
                      <p className="max-w-[12rem] break-keep text-xl font-bold leading-tight text-white">상태 관리 실습 후 팀별 PR 리뷰</p>
                      <p className="mt-2 text-xs leading-relaxed text-white/55">자료, 출석, 과제 링크가 같은 카드 안에서 이어집니다.</p>
                    </div>
                    <div className="grid gap-3">
                      {[
                        { label: "출석", value: "42/46", color: "text-secondary" },
                        { label: "난이도", value: "중급", color: "text-cyan-200" },
                        { label: "과제", value: "PR 31개", color: "text-amber-200" },
                      ].map((item) => (
                        <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-3">
                          <p className="text-xs font-semibold text-white/45">{item.label}</p>
                          <p className={cn("mt-1 text-lg font-bold", item.color)}>{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {["세션 노트", "실습 코드", "멘토 코멘트"].map((item) => (
                      <div key={item} className="rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2 text-xs font-semibold text-white/70">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-5">
                {aboutItems.map((item, index) => {
                  const active = index === 2
                  const parts = item.title.split(item.highlight)
                  return (
                    <div key={item.title} className={cn("border-l-2 pl-5 transition-colors duration-[var(--duration-normal)] ease-[var(--ease-default)]", active ? "border-primary" : "border-white/10")}>
                      <h4 className={cn("mb-2 text-lg font-bold", active ? "text-white" : "text-muted-foreground")}>
                        {parts[0]}
                        <span className={active ? "text-primary" : "text-muted-foreground/80"}>{item.highlight}</span>
                        {parts[1]}
                      </h4>
                      {active && <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{item.description}</p>}
                    </div>
                  )
                })}
              </div>
            </div>
          </SpecimenFrame>

          <SpecimenFrame
            title="활동 카드 확장"
            description="hover 또는 focus에 따라 주요 활동 카드 하나를 확장하는 홈 활동 소개 패턴입니다."
            tokens={["RoadmapSection", "activity-card"]}
          >
            <div className="flex min-h-[280px] flex-col gap-3 xl:flex-row">
              {activities.map((activity, index) => {
                const active = index === 1
                const Icon = activity.icon
                return (
                  <article
                    key={activity.title}
                    className={cn(
                      "relative min-h-40 overflow-hidden rounded-2xl border border-white/10 bg-card/75 p-5 transition-[border-color,opacity,flex] duration-[var(--duration-normal)] ease-[var(--ease-default)]",
                      active ? "xl:flex-[1.8] border-secondary/25" : "xl:flex-[0.95] opacity-80",
                    )}
                  >
                    <div className={cn("absolute inset-0 bg-gradient-to-br", activity.tone)} />
                    <div className="absolute inset-0 bg-black/55" />
                    <span className="absolute top-4 right-4 font-mono text-[10px] font-bold text-white/45">0{index + 1}</span>
                    <div className="relative z-10 flex h-full flex-col justify-end">
                      <div className="mb-4 flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white">
                        <Icon className="size-4" />
                      </div>
                      <Badge className="mb-3 w-fit rounded-full bg-white/15 text-[10px] text-white">{activity.tag}</Badge>
                      <h4 className="text-xl font-bold text-white">{activity.title}</h4>
                      <p className="mt-1 text-xs font-semibold text-white/55">{activity.metric}</p>
                      {active && (
                        <p className="mt-2 text-sm leading-relaxed text-white/75">
                          기획, 개발, 운영진 리뷰가 한 흐름으로 이어져 실제 작동하는 서비스를 구현합니다.
                        </p>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </SpecimenFrame>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <SpecimenFrame
            title="연간 활동 타임라인"
            description="월별 활동을 긴 가로 타임라인으로 보여주는 planning view입니다."
            tokens={["timeline", "scroll-x", "event-pill"]}
          >
            <div className="ds-inset-panel overflow-x-auto rounded-2xl border border-white/[0.055] p-5">
              <div className="min-w-[720px]">
                <div className="relative mb-5 grid grid-cols-12">
                  <div className="absolute top-[36px] right-0 left-0 h-px bg-gradient-to-r from-primary via-secondary to-chart-1" />
                  {["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"].map((month) => (
                    <div key={month} className="relative z-10 flex flex-col items-center gap-4">
                      <span className="text-xs font-bold text-white/80">{month}</span>
                      <span className="size-2.5 rounded-full bg-primary ring-2 ring-primary/20" />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
                  {timelineItems.map((item) => (
                    <div key={`${item.month}-${item.label}`} className={cn("rounded-2xl border px-3 py-2.5 text-center text-xs font-bold", item.className, item.span)}>
                      <span className="mb-1 block font-mono text-[10px] opacity-60">{item.month}</span>
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpecimenFrame>

          <SpecimenFrame
            title="프로젝트 프리뷰"
            description="홈 프로젝트 프리뷰를 실제 서비스 화면, 팀 상태, 산출물 링크가 함께 보이는 artifact 카드로 축약한 specimen입니다."
            tokens={["ProjectsPreviewSection", "service-preview", "artifact-card"]}
          >
            <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-background px-5 py-6 sm:px-10">
              <div className="absolute inset-x-10 top-8 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
              <article className="relative z-20 grid w-full max-w-[640px] overflow-hidden rounded-2xl border border-white/10 bg-card elevation-2 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="border-b border-white/10 bg-[#eef8ff] p-3 text-slate-950 lg:border-r lg:border-b-0">
                  <div className="mb-3 flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-red-400" />
                    <span className="size-2.5 rounded-full bg-amber-400" />
                    <span className="size-2.5 rounded-full bg-secondary" />
                    <span className="ml-2 rounded-full bg-white px-3 py-1 font-mono text-[10px] font-semibold text-slate-500">campus-loop.app</span>
                  </div>
                  <div className="rounded-2xl border border-slate-950/10 bg-white p-4 shadow-[0_24px_60px_-48px_rgba(15,23,42,0.8)]">
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div>
                        <Badge className="mb-2 rounded-full border-sky-200 bg-sky-50 text-[10px] font-semibold text-sky-700">캠퍼스 생활 서비스</Badge>
                        <h4 className="text-2xl font-bold text-slate-950">Campus Loop</h4>
                        <p className="mt-1 text-sm font-medium text-slate-600">공강 시간에 만나는 팀원 매칭</p>
                      </div>
                      <div className="rounded-2xl bg-slate-950 p-2 text-white">
                        <Code2 className="size-5" />
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {[
                        { label: "오늘 매칭", value: "18" },
                        { label: "리뷰 완료", value: "7" },
                        { label: "배포", value: "v0.8" },
                      ].map((item) => (
                        <div key={item.label} className="rounded-xl border border-slate-950/10 bg-slate-50 p-3">
                          <p className="text-[11px] font-semibold text-slate-500">{item.label}</p>
                          <p className="mt-1 text-xl font-bold text-slate-950">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 rounded-xl border border-slate-950/10 bg-slate-950 p-3">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white/70">다음 배포 체크</span>
                        <span className="rounded-full bg-secondary/20 px-2 py-1 text-[10px] font-semibold text-teal-200">Ready</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-primary to-secondary" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-4 p-5">
                  <div>
                    <Badge variant="secondary" className="mb-3 rounded-full border-white/10 bg-white/10 text-[10px] text-white">
                      14기 · 팀 프로젝트
                    </Badge>
                    <h4 className="text-2xl font-bold leading-tight text-white">기능보다 먼저 맥락이 보이는 프로젝트 카드</h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      홈에서는 예쁜 썸네일보다 어떤 문제를 해결했고, 어디까지 검수됐으며, 어떤 산출물을 볼 수 있는지가 먼저 보여야 합니다.
                    </p>
                  </div>
                  <div className="space-y-2">
                    {[
                      { label: "역할", value: "FE 2 · BE 2 · PM 1" },
                      { label: "상태", value: "데모데이 QA 진행" },
                      { label: "산출물", value: "Web · GitHub · 회고" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5">
                        <span className="text-xs font-semibold text-white/45">{item.label}</span>
                        <span className="text-right text-xs font-semibold text-white/80">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
              <button type="button" className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/10 bg-card/80 p-2.5 text-white/70 backdrop-blur-md focus-visible:ring-2 focus-visible:ring-ring/50 sm:left-5 sm:p-3" aria-label="이전 프로젝트">
                <ChevronLeft className="size-4 sm:size-5" />
              </button>
              <button type="button" className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/10 bg-card/80 p-2.5 text-white/70 backdrop-blur-md focus-visible:ring-2 focus-visible:ring-ring/50 sm:right-5 sm:p-3" aria-label="다음 프로젝트">
                <ChevronRight className="size-4 sm:size-5" />
              </button>
            </div>
          </SpecimenFrame>
        </div>
      </div>
    </section>
  )
}
