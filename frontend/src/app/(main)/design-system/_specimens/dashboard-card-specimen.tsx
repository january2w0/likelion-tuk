import { AlertTriangle, ArrowUpRight, BarChart3, CalendarRange, CheckCircle2, Clock3, FileText, FolderHeart, Layers, Loader2, RefreshCw, ShieldCheck, TrendingUp, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const kpiStats = [
  { title: "월간 방문", value: "2,840", suffix: "명", period: "최근 30일", comparison: "전월 대비 +14.2%", icon: BarChart3, tone: "success", progress: 82 },
  { title: "등록 아기사자", value: "42", suffix: "명", period: "14기", comparison: "모집 목표 68%", icon: Users, tone: "info", progress: 68 },
  { title: "세션 자료", value: "18", suffix: "개", period: "2026-1", comparison: "이번 주 +2개", icon: FileText, tone: "neutral", progress: 74 },
  { title: "프로젝트 검수", value: "8", suffix: "개", period: "데모데이", comparison: "2개 보완 필요", icon: FolderHeart, tone: "warning", progress: 61 },
]

const recentMembers = [
  { id: 1, name: "김태희", track: "프론트엔드", role: "14기 부원", status: "활성", date: "2026-06-02" },
  { id: 2, name: "이민우", track: "백엔드", role: "14기 부원", status: "대기", date: "2026-06-01" },
  { id: 3, name: "박지성", track: "기획/디자인", role: "14기 부원", status: "검토", date: "2026-05-30" },
]

const statusStyle = {
  활성: { icon: CheckCircle2, className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300" },
  대기: { icon: Clock3, className: "border-amber-400/20 bg-amber-400/10 text-amber-300" },
  검토: { icon: ShieldCheck, className: "border-sky-400/20 bg-sky-400/10 text-sky-300" },
} as const

const toneStyle = {
  success: { icon: "text-emerald-300", bar: "bg-emerald-300", badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300" },
  info: { icon: "text-sky-300", bar: "bg-sky-300", badge: "border-sky-400/20 bg-sky-400/10 text-sky-300" },
  warning: { icon: "text-amber-300", bar: "bg-amber-300", badge: "border-amber-400/20 bg-amber-400/10 text-amber-300" },
  neutral: { icon: "text-muted-foreground", bar: "bg-white/45", badge: "border-white/[0.08] bg-white/[0.035] text-muted-foreground" },
} as const

const trackDistribution = [
  { name: "프론트엔드", count: 18, percentage: 43, color: "bg-sky-300" },
  { name: "백엔드", count: 15, percentage: 36, color: "bg-emerald-300" },
  { name: "기획/디자인", count: 9, percentage: 21, color: "bg-amber-300" },
]

const stateCards = [
  { title: "자료 동기화", desc: "세션 자료를 불러오는 중", icon: Loader2, state: "loading" },
  { title: "승인 대기 없음", desc: "현재 검토할 신규 가입자가 없습니다", icon: CheckCircle2, state: "empty" },
  { title: "위키 권한 오류", desc: "편집 권한 API 응답을 확인해야 합니다", icon: AlertTriangle, state: "error" },
]

export function DashboardCardSpecimen() {
  return (
    <section>
      <SectionHeader title="대시보드 카드 패턴" id="dashboard-card" index="L-06" eyebrow="candidate" />
      <div className="grid gap-6">
        <SpecimenFrame title="운영 KPI 카드" description="관리자 KPI는 값, 기간, 비교값, 진행률, 상태 색이 함께 있어야 샘플 데이터가 아니라 운영 지표처럼 읽힙니다." tokens={["Metric Card", "period", "comparison"]}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <CalendarRange className="size-4 text-sky-200" />
              2026년 6월 운영 현황
            </div>
            <div className="flex rounded-full border border-white/[0.08] bg-white/[0.025] p-1">
              {["7일", "30일", "학기"].map((period, index) => (
                <button
                  key={period}
                  type="button"
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-[var(--duration-fast)]",
                    index === 1 ? "bg-white text-slate-950" : "text-muted-foreground hover:text-white",
                  )}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {kpiStats.map((kpi) => {
              const Icon = kpi.icon
              const tone = toneStyle[kpi.tone as keyof typeof toneStyle]
              return (
                <article key={kpi.title} className="relative overflow-hidden rounded-2xl border ds-data-surface p-5 elevation-2 card-interactive">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground">{kpi.title}</span>
                      <span className="mt-1 block text-[11px] text-muted-foreground/55">{kpi.period}</span>
                    </div>
                    <div className={cn("flex size-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.035]", tone.icon)}>
                      <Icon className="size-4" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="block text-3xl font-semibold tabular-nums text-white">
                      {kpi.value} <span className="text-base font-semibold text-muted-foreground">{kpi.suffix}</span>
                    </span>
                    <span className={cn("inline-flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold", tone.badge)}>
                      <TrendingUp className="size-3" />
                      {kpi.comparison}
                    </span>
                  </div>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.055]">
                    <div className={cn("h-full rounded-full", tone.bar)} style={{ width: `${kpi.progress}%` }} />
                  </div>
                </article>
              )
            })}
          </div>
        </SpecimenFrame>

        <div className="grid gap-6 lg:grid-cols-3">
          <SpecimenFrame title="트랙 분포 패널" description="작은 차트성 패널은 비교 기간과 숫자 rail을 고정합니다." tokens={["Chart Panel", "track mix"]}>
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="size-4 text-sky-200" />
                  <h3 className="text-sm font-semibold text-white">트랙별 분포</h3>
                </div>
                <span className="text-[11px] font-medium text-muted-foreground">14기 기준</span>
              </div>
              {trackDistribution.map((item) => (
                <div key={item.name} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white">{item.name}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {item.count}명 ({item.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/[0.055]">
                    <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.percentage}%` }} />
                  </div>
                </div>
              ))}
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                <p className="text-xs font-semibold text-white">다음 확인</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">백엔드 멘토 배정이 목표보다 2명 부족합니다.</p>
              </div>
            </div>
          </SpecimenFrame>

          <SpecimenFrame title="가입 현황 테이블" description="최근 활동, 가입 현황, 관리 목록을 담는 대시보드 테이블 표면입니다." className="lg:col-span-2" tokens={["Data Panel", "status badge"]}>
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div className="flex items-center gap-2">
                <Users className="size-4 text-emerald-300" />
                <h3 className="text-sm font-semibold text-white">신규 아기사자 가입 현황</h3>
              </div>
              <button type="button" className="flex items-center gap-1 text-xs font-semibold text-sky-200 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-default)] hover:text-white">
                전체 보기
                <ArrowUpRight className="size-3" />
              </button>
            </div>
            <div className="ds-inset-panel mt-4 overflow-hidden rounded-xl border border-white/[0.055]">
              <div className="overflow-x-auto">
                <table className="spec-table w-full min-w-[580px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/[0.06] bg-white/[0.035] text-[11px] font-semibold text-muted-foreground">
                      <th className="p-3">부원명</th>
                      <th className="p-3">트랙</th>
                      <th className="p-3">직책</th>
                      <th className="p-3">가입일</th>
                      <th className="p-3 text-right">상태</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.055] font-medium text-white/90">
                    {recentMembers.map((member) => {
                      const status = statusStyle[member.status as keyof typeof statusStyle]
                      const StatusIcon = status.icon
                      return (
                        <tr key={member.id} className="transition-colors duration-[var(--duration-fast)] ease-[var(--ease-default)] hover:bg-white/[0.025]">
                          <td className="p-3 font-semibold text-white">{member.name}</td>
                          <td className="p-3">
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                className={cn(
                                  "size-1.5 rounded-full",
                                  member.track === "프론트엔드" ? "bg-sky-300" : member.track === "백엔드" ? "bg-emerald-300" : "bg-amber-300",
                                )}
                              />
                              {member.track}
                            </span>
                          </td>
                          <td className="p-3 text-muted-foreground">{member.role}</td>
                          <td className="p-3 font-mono text-muted-foreground">{member.date}</td>
                          <td className="p-3 text-right">
                            <Badge className={cn("gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold", status.className)}>
                              <StatusIcon className="size-3" />
                              {member.status}
                            </Badge>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </SpecimenFrame>
        </div>

        <SpecimenFrame title="대시보드 상태 패널" description="대시보드가 제품처럼 보이려면 정상 숫자뿐 아니라 loading, empty, error 상태가 같은 밀도로 설계되어야 합니다." tokens={["loading", "empty", "error"]}>
          <div className="grid gap-4 md:grid-cols-3">
            {stateCards.map((state) => {
              const Icon = state.icon
              return (
                <div key={state.title} className="rounded-2xl border ds-data-surface p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <Icon className={cn("size-5", state.state === "loading" ? "animate-spin text-sky-200" : state.state === "error" ? "text-amber-300" : "text-emerald-300")} />
                    {state.state === "loading" && <RefreshCw className="size-3.5 text-muted-foreground/45" />}
                  </div>
                  <h4 className="text-sm font-semibold text-white">{state.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{state.desc}</p>
                  <div className="mt-4 h-1 rounded-full bg-white/[0.055]">
                    <div className={cn("h-full rounded-full", state.state === "error" ? "w-2/5 bg-amber-300" : state.state === "loading" ? "w-3/5 bg-sky-300" : "w-full bg-emerald-300")} />
                  </div>
                </div>
              )
            })}
          </div>
        </SpecimenFrame>
      </div>
    </section>
  )
}
