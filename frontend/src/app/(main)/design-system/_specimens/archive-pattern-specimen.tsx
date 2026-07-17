import { CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Clock3, Gauge, ImageIcon, Presentation, UserRound, X } from "lucide-react"

import { cn } from "@/lib/utils"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const sessionGoals = ["컴포넌트 책임을 화면 단위로 분리", "상태 변경과 렌더링 흐름 실습", "팀 프로젝트에 적용할 UI contract 작성"]
const sessionMaterials = [
  { label: "슬라이드", value: "38p" },
  { label: "실습 파일", value: "2개" },
  { label: "과제", value: "PR 제출" },
]

const galleryItems = [
  {
    title: "중앙 해커톤 발표",
    semester: "2026-1",
    category: "해커톤",
    file: "DSC_0412.jpg",
    caption: "최종 데모 발표와 심사 피드백",
    tone: "info",
  },
  {
    title: "연합 세션 현장",
    semester: "2025-2",
    category: "세션",
    file: "IMG_1834.jpg",
    caption: "프론트엔드 파트 코드 리뷰",
    tone: "success",
  },
]

const toneClass = {
  info: "from-sky-400/16 to-blue-500/8 text-sky-200",
  success: "from-emerald-400/14 to-teal-500/8 text-emerald-200",
} as const

export function ArchivePatternSpecimen() {
  return (
    <section>
      <SectionHeader title="아카이브 패턴" id="archive-patterns" index="L-07" eyebrow="lab" />
      <div className="grid gap-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <SpecimenFrame
            title="세션 자료 패킷"
            description="스터디 세션 목록의 대형 카드입니다. 커버 장식보다 주차, 멘토, 난이도, 자료 개수, 학습 목표, 과제 상태가 먼저 읽혀야 합니다."
            tokens={["Session Packet", "difficulty", "assignment state"]}
          >
            <article className="group flex flex-col">
              <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border ds-editorial-surface p-7 elevation-2 transition-[transform,border-color] duration-[var(--duration-normal)] ease-[var(--ease-default)] hover:-translate-y-1 hover:border-sky-300/18">
                <div className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/24 to-transparent" />
                <div className="relative z-10">
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-sky-200">14기 프론트엔드 / Week 04</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.035] px-2.5 py-1">
                          <CalendarDays className="size-3" />
                          2026.04.11
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.035] px-2.5 py-1">
                          <Clock3 className="size-3" />
                          19:00-21:00
                        </span>
                      </div>
                    </div>
                    <span className="rounded-md border border-amber-400/18 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">과제 제출 중</span>
                  </div>

                  <h3 className="max-w-sm text-3xl font-semibold leading-snug text-white">React 컴포넌트와 상태 흐름</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
                    동아리 프로젝트 화면을 기준으로 props, state, event handler의 책임을 분리하고 검수 가능한 단위로 정리합니다.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-2">
                    {sessionMaterials.map((material) => (
                      <div key={material.label} className="rounded-xl border border-white/[0.07] bg-white/[0.035] px-3 py-3">
                        <span className="block text-[11px] font-medium text-muted-foreground">{material.label}</span>
                        <span className="mt-1 block text-sm font-semibold text-white">{material.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-8">
                  <div className="mb-5 grid gap-3 rounded-xl border border-white/[0.06] bg-black/18 p-4 text-xs text-white/90">
                    <div className="flex items-center gap-2">
                      <UserRound className="size-3.5 text-muted-foreground" />
                      <span className="w-14 text-muted-foreground">멘토</span>
                      <span className="font-semibold">김프론트 · 운영진</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gauge className="size-3.5 text-muted-foreground" />
                      <span className="w-14 text-muted-foreground">난이도</span>
                      <div className="flex gap-1.5">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <span key={index} className={index < 4 ? "size-2 rounded-full bg-amber-300" : "size-2 rounded-full bg-white/18"} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-2.5 text-xs leading-relaxed text-white/85">
                    {sessionGoals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-300" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 px-3">
                <h4 className="font-semibold text-white group-hover:text-sky-200">React 컴포넌트와 상태 흐름</h4>
                <p className="mt-1 text-xs font-medium text-muted-foreground">세션 자료 · 실습 · 과제 제출 상태 포함</p>
              </div>
            </article>
          </SpecimenFrame>

          <SpecimenFrame
            title="활동 기록 갤러리"
            description="활동 기록 탭의 이미지 카드와 학기 rail입니다. 이미지가 없어도 파일명, 장면, 캡션, 분류가 살아 있어야 실제 기록물처럼 보입니다."
            tokens={["Activity Record", "semester rail", "caption"]}
          >
            <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_120px]">
              <div className="grid gap-5 sm:grid-cols-2">
                {galleryItems.map((item) => (
                  <article key={item.title} className="group cursor-pointer">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/[0.065] bg-[#0d141d] elevation-2 card-interactive">
                      <div className={cn("absolute inset-0 bg-gradient-to-br", toneClass[item.tone as keyof typeof toneClass])} />
                      <div className="absolute inset-3 rounded-xl border border-white/[0.08] bg-[#070b10]/82 p-3">
                        <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-2">
                          <span className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] text-white/42">
                            <ImageIcon className="size-3 shrink-0" />
                            <span className="truncate">{item.file}</span>
                          </span>
                          <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] font-semibold text-white/65">{item.category}</span>
                        </div>
                        <div className="mt-3 grid h-[calc(100%-2rem)] grid-rows-[1fr_auto] gap-3">
                          <div className="relative overflow-hidden rounded-lg border border-white/[0.06] bg-black/24">
                            <div className="absolute top-6 right-8 left-8 h-16 rounded-lg border border-white/[0.08] bg-white/[0.055]" />
                            <div className="absolute top-10 left-12 h-2 w-28 rounded-full bg-white/20" />
                            <div className="absolute right-10 bottom-7 left-10 flex justify-center gap-2">
                              {Array.from({ length: 5 }).map((_, index) => (
                                <span key={index} className="h-9 w-5 rounded-t-full bg-white/[0.10]" />
                              ))}
                            </div>
                          </div>
                          <div className="rounded-lg border border-white/[0.055] bg-white/[0.035] px-3 py-2">
                            <p className="line-clamp-1 text-xs font-semibold text-white">{item.caption}</p>
                            <p className="mt-0.5 text-[11px] text-muted-foreground">{item.semester} · LIKELION TUK</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 px-1">
                      <h4 className="text-lg font-semibold text-white transition-colors duration-[var(--duration-fast)] group-hover:text-sky-200">{item.title}</h4>
                      <p className="mt-1 text-sm font-medium text-muted-foreground">{item.category} · {item.semester}</p>
                    </div>
                  </article>
                ))}
              </div>
              <aside className="border-l border-white/10 pl-5">
                <div className="flex flex-row gap-5 overflow-x-auto md:flex-col">
                  {["2026-1", "2025-2", "2025-1"].map((semester, index) => (
                    <button key={semester} type="button" className={index === 0 ? "relative text-left text-sm font-semibold text-white" : "text-left text-sm font-semibold text-muted-foreground/50 transition-colors duration-[var(--duration-fast)] hover:text-muted-foreground"}>
                      {index === 0 && <span className="absolute top-1/2 left-[-23px] hidden size-1.5 -translate-y-1/2 rounded-full bg-sky-300 md:block" />}
                      {semester}
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          </SpecimenFrame>
        </div>

        <SpecimenFrame
          title="활동 이미지 모달"
          description="활동 상세 이미지 viewer입니다. 사진 자체, 캡션, 파일 메타, 이전/다음 조작이 분리되어야 합니다."
          tokens={["record viewer", "carousel controls", "light surface"]}
        >
          <div className="mx-auto grid max-w-3xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_44px_rgba(0,0,0,0.32)] lg:grid-cols-[minmax(0,1fr)_260px]">
            <div className="relative aspect-[16/11] overflow-hidden bg-[#111827] lg:aspect-auto">
              <div className="absolute inset-6 rounded-xl border border-white/12 bg-[#0b1118] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-white/45">DSC_0412.jpg</span>
                  <span className="rounded-full bg-emerald-400/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">발표 기록</span>
                </div>
                <div className="relative h-[calc(100%-2rem)] overflow-hidden rounded-lg border border-white/10 bg-black/30">
                  <div className="absolute top-8 right-10 left-10 h-24 rounded-lg border border-white/10 bg-white/[0.06]" />
                  <Presentation className="absolute top-14 left-1/2 size-8 -translate-x-1/2 text-white/30" />
                  <div className="absolute right-12 bottom-10 left-12 flex justify-center gap-3">
                    {Array.from({ length: 7 }).map((_, index) => (
                      <span key={index} className="h-12 w-7 rounded-t-full bg-white/[0.11]" />
                    ))}
                  </div>
                </div>
              </div>
              <button type="button" className="absolute top-4 right-4 rounded-full bg-black/45 p-2.5 text-white focus-visible:ring-2 focus-visible:ring-ring/50" aria-label="닫기">
                <X className="size-4" />
              </button>
              <button type="button" className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full bg-black/45 p-2.5 text-white focus-visible:ring-2 focus-visible:ring-ring/50" aria-label="이전 이미지">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full bg-black/45 p-2.5 text-white focus-visible:ring-2 focus-visible:ring-ring/50" aria-label="다음 이미지">
                <ChevronRight className="size-5" />
              </button>
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-white" />
                <span className="size-1.5 rounded-full bg-white/40" />
              </div>
            </div>
            <div className="flex flex-col justify-between gap-6 p-7">
              <div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-md bg-sky-500/10 px-2.5 py-1 text-[10px] font-semibold text-sky-700">2026-1</span>
                  <span className="rounded-md bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-gray-600">해커톤</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-950">중앙 해커톤 발표 기록</h3>
                <p className="mt-3 text-[13.5px] font-medium leading-relaxed text-gray-600">
                  최종 데모 발표와 심사 피드백이 진행된 활동 기록입니다. 모달 안에서는 사진, 설명, 파일 정보가 분리되어야 합니다.
                </p>
              </div>
              <div className="grid gap-2 text-xs text-gray-600">
                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <span className="font-medium">촬영</span>
                  <span className="font-mono">2026.05.18</span>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <span className="font-medium">파일</span>
                  <span className="font-mono">1 / 12</span>
                </div>
              </div>
            </div>
          </div>
        </SpecimenFrame>
      </div>
    </section>
  )
}
