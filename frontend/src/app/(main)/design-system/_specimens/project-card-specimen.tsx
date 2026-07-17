import { ArrowUpRight, CalendarDays, CheckCircle2, FileCode2, GitBranch, LayoutDashboard, Link2, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const sampleProject = {
  title: "캠퍼스 링크",
  cohort: "14기",
  description: "한국공학대학교 학생들이 팀원을 찾고 프로젝트 산출물을 한 곳에서 정리하는 협업 보드입니다.",
  url: "campus-link.likelion-tuk.dev",
  team: "프론트 2 · 백엔드 2 · 디자인 1",
}

const projectMeta = [
  { icon: Users, label: "역할", value: "PM · FE · BE" },
  { icon: FileCode2, label: "산출물", value: "데모 · 레포 · 발표자료" },
  { icon: CalendarDays, label: "최근 업데이트", value: "06.02" },
]

const reviewChecks = [
  { label: "데모 링크", value: "연결됨", tone: "success" },
  { label: "README", value: "보완 필요", tone: "warning" },
  { label: "발표 자료", value: "검수 대기", tone: "info" },
  { label: "팀 회고", value: "작성 완료", tone: "success" },
]

const artifactRows = [
  { title: "프로젝트 모집 보드", meta: "12개 팀 · 38명 참여", active: true },
  { title: "릴리즈 체크리스트", meta: "4 / 6 항목 완료", active: false },
  { title: "최종 발표 자료", meta: "PDF · 16 pages", active: false },
]

const statusTone = {
  success: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  warning: "border-amber-400/20 bg-amber-400/10 text-amber-300",
  info: "border-sky-400/20 bg-sky-400/10 text-sky-300",
} as const

export function ProjectCardSpecimen() {
  return (
    <section>
      <SectionHeader title="프로젝트 카드 패턴" id="project-card" index="L-04" eyebrow="candidate" />
      <SpecimenFrame
        title="프로젝트 카드"
        description="프로젝트 목록과 추천 영역에 쓰는 카드입니다. 썸네일은 장식용 메쉬가 아니라 실제 서비스 화면, 검수 상태, 연결된 산출물이 먼저 보이도록 구성합니다."
        tokens={["Product Card", "artifact preview", "review state"]}
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <article className="group block overflow-hidden rounded-2xl border ds-product-surface elevation-2 card-interactive">
            <div className="relative aspect-video overflow-hidden border-b border-white/[0.06] bg-[#0b121a]">
              <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/20 to-transparent" />
              <div className="absolute inset-4 rounded-xl border border-white/[0.08] bg-[#071018] shadow-[0_18px_42px_rgba(0,0,0,0.24)] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-default)] group-hover:scale-[1.01]">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-red-400/70" />
                    <span className="size-1.5 rounded-full bg-amber-400/70" />
                    <span className="size-1.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <span className="truncate font-mono text-[9px] font-medium text-white/35">{sampleProject.url}</span>
                </div>
                <div className="grid h-[calc(100%-2.25rem)] grid-cols-[0.38fr_1fr]">
                  <aside className="border-r border-white/[0.06] bg-white/[0.025] p-3">
                    <div className="mb-4 flex items-center gap-2">
                      <span className="flex size-6 items-center justify-center rounded-md bg-sky-400/12 text-[10px] font-semibold text-sky-200">TUK</span>
                      <span className="h-2 w-16 rounded-full bg-white/20" />
                    </div>
                    <div className="space-y-2">
                      {["모집", "회의록", "릴리즈"].map((item, index) => (
                        <span
                          key={item}
                          className={cn(
                            "flex h-6 items-center rounded-md px-2 text-[10px] font-medium",
                            index === 0 ? "bg-sky-400/10 text-sky-100" : "bg-white/[0.03] text-white/42",
                          )}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </aside>
                  <main className="p-3">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[10px] font-medium text-white/38">프로젝트 모집 보드</span>
                        <span className="mt-1 block h-2 w-28 rounded-full bg-white/24" />
                      </div>
                      <span className="hidden whitespace-nowrap rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 sm:inline-flex">
                        검수 대기
                      </span>
                      <span className="size-2 rounded-full bg-emerald-300 sm:hidden" aria-label="검수 대기" />
                    </div>
                    <div className="grid h-[calc(100%-2.25rem)] grid-rows-[1fr_auto] gap-3">
                      <div className="grid grid-cols-3 gap-2">
                        {["기획", "개발", "발표"].map((stage, index) => (
                          <div key={stage} className="rounded-lg border border-white/[0.055] bg-white/[0.025] p-2">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="text-[9px] font-semibold text-white/52">{stage}</span>
                              <span className={cn("size-1.5 rounded-full", index === 0 ? "bg-emerald-300" : index === 1 ? "bg-sky-300" : "bg-amber-300")} />
                            </div>
                            <div className="space-y-1.5">
                              <span className="block h-1.5 rounded-full bg-white/16" />
                              <span className="block h-1.5 w-4/5 rounded-full bg-white/10" />
                              <span className="block h-1.5 w-2/3 rounded-full bg-white/8" />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-[1fr_72px] gap-2">
                        <div className="rounded-lg border border-white/[0.055] bg-sky-400/[0.045] p-2">
                          <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium text-sky-200">
                            <LayoutDashboard className="size-3" />
                            데모 화면 캡처
                          </div>
                          <div className="h-7 rounded-md bg-white/[0.055]" />
                        </div>
                        <div className="rounded-lg border border-white/[0.055] bg-white/[0.025] p-2 text-center">
                          <span className="block text-lg font-semibold tabular-nums text-white">4/6</span>
                          <span className="text-[9px] text-white/38">검수</span>
                        </div>
                      </div>
                    </div>
                  </main>
                </div>
              </div>
              <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between gap-3">
                <span className="rounded-full bg-slate-950/72 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                  {sampleProject.cohort} 프로젝트
                </span>
                <span className="hidden rounded-full border border-white/10 bg-slate-950/58 px-2.5 py-1 font-mono text-[10px] text-white/70 backdrop-blur-sm sm:inline-flex">
                  demo linked
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-2.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-sky-200">{sampleProject.title}</h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{sampleProject.team}</p>
                </div>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-muted-foreground transition-colors group-hover:text-sky-200" aria-hidden="true">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
              <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground text-pretty">{sampleProject.description}</p>
              <div className="mb-4 grid gap-2 sm:grid-cols-3">
                {projectMeta.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-lg border border-white/[0.055] bg-black/18 px-3 py-2">
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground/70">
                      <Icon className="size-3" />
                      {label}
                    </div>
                    <p className="text-xs font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["Next.js", "Supabase", "Figma", "발표자료"].map((tag) => (
                  <Badge key={tag} variant="outline" className="rounded-full border-white/[0.08] bg-white/[0.025] px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </article>

          <div className="grid content-start gap-4">
            <div className="rounded-2xl border ds-data-surface p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-semibold text-white">검수 체크</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">카드가 보여줘야 하는 실제 운영 상태입니다.</p>
                </div>
                <GitBranch className="size-4 text-muted-foreground/50" />
              </div>
              <div className="grid gap-2">
                {reviewChecks.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.055] bg-white/[0.025] px-3 py-2.5">
                    <span className="text-xs font-medium text-white/82">{item.label}</span>
                    <span className={cn("rounded-full border px-2 py-0.5 text-[10px] font-semibold", statusTone[item.tone as keyof typeof statusTone])}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border ds-doc-surface p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h4 className="text-sm font-semibold text-white">연결된 산출물</h4>
                <Link2 className="size-4 text-sky-300/75" />
              </div>
              <div className="divide-y divide-white/[0.06]">
                {artifactRows.map((row) => (
                  <button
                    key={row.title}
                    type="button"
                    className={cn(
                      "flex w-full items-center justify-between gap-3 py-3 text-left transition-colors duration-[var(--duration-fast)] hover:text-white",
                      row.active ? "text-white" : "text-muted-foreground",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{row.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground/65">{row.meta}</span>
                    </span>
                    {row.active ? <CheckCircle2 className="size-4 shrink-0 text-emerald-300" /> : <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground/35" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SpecimenFrame>
    </section>
  )
}
