import { ArrowLeft, Award, Calendar, CheckCircle2, Clock, CodeXml as Github, ExternalLink, Layers, User } from "lucide-react"

import { Badge } from "@/components/ui/badge"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const infoRows = [
  { icon: User, label: "담당 멘토", value: "김프론트" },
  { icon: Calendar, label: "진행 기수", value: "2026년 13기" },
  { icon: Clock, label: "세션 일정", value: "매주 화요일" },
]

export function DetailLayoutSpecimen() {
  return (
    <section>
      <SectionHeader title="Editorial Detail Layout" id="detail-layout" index="L-08" eyebrow="candidate" />
      <SpecimenFrame
        title="Project / Session Detail"
        description="프로젝트 상세와 세션 상세에서 반복되는 2-column editorial layout입니다. 미디어 hero, 본문 섹션, sticky info hub를 한 계약으로 묶습니다."
        tokens={["EditorialDetailLayout", "InfoHubSidebar", "SectionHeader"]}
      >
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <a href="#" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/5 bg-white/5 px-4 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-ring/50">
              <ArrowLeft className="size-3.5" />
              목록으로 돌아가기
            </a>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-muted/20 to-muted/5 elevation-2">
              <div className="absolute inset-0 bg-premium-mesh opacity-100" />
              <div className="absolute inset-0 bg-noise-overlay opacity-[0.06]" />
              <div className="absolute top-5 right-5 rounded-full border border-white/25 bg-slate-950/45 px-3 py-1 font-mono text-[10px] font-bold text-white backdrop-blur-md">
                2026 PROJECT
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="select-none font-mono text-[clamp(2.5rem,8vw,4.5rem)] font-bold text-slate-900/10">TUK Connect</span>
              </div>
              <div className="absolute bottom-6 left-6">
                <span className="rounded-full bg-white/40 px-3.5 py-1 font-mono text-[10px] font-bold text-slate-800 backdrop-blur-sm">
                  TUK CONNECT · MESH FRAMEWORK
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-10">
              <section>
                <div className="mb-6">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="font-mono text-xs font-bold uppercase text-primary/70">01 / VALUE</span>
                    <div className="h-px flex-1 bg-white/5" />
                  </div>
                  <h3 className="text-xl font-bold text-white">프로젝트 소개 및 핵심 가치</h3>
                </div>
                <p className="text-[15px] leading-[1.8] text-muted-foreground/80 text-pretty">
                  사용자 경험과 실질적인 문제 해결에 초점을 맞춘 에디토리얼 본문입니다. 상세 페이지 본문은 카드 안에 가두지 않고 읽기 흐름을 우선합니다.
                </p>
              </section>
              <section className="ds-inset-panel rounded-2xl border border-white/[0.055] p-6 backdrop-blur-md">
                <h4 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                  <CheckCircle2 className="size-4 text-primary" />
                  이런 분들께 추천합니다
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {["React 컴포넌트 구조를 익히고 싶은 분", "프로젝트 기반 실습을 원하는 분", "디자인 시스템 적용 사례가 필요한 분"].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground/80">
                      <span className="mt-1 text-primary">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="flex flex-col gap-6 rounded-2xl border border-white/[0.065] bg-card/80 p-7 backdrop-blur-xl elevation-2">
              <div>
                <h3 className="text-3xl font-bold leading-tight text-white">TUK Connect</h3>
                <div className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground/40">
                  <Award className="size-3.5 text-secondary" />
                  Project Info Hub
                </div>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex flex-col gap-3">
                <p className="font-mono text-[10px] font-bold uppercase text-muted-foreground/50">Overview</p>
                {infoRows.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="ds-inset-panel flex items-center justify-between rounded-lg border border-white/[0.045] px-3 py-2 text-xs text-muted-foreground/70">
                    <span className="flex items-center gap-1.5">
                      <Icon className="size-3.5 text-muted-foreground/40" />
                      {label}
                    </span>
                    <span className="font-semibold text-white">{value}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between text-xs text-muted-foreground/70">
                  <span className="flex items-center gap-1.5">
                    <Layers className="size-3.5 text-muted-foreground/40" />
                    난이도
                  </span>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span key={index} className={index < 4 ? "size-2 rounded-full bg-[#f97316]" : "size-2 rounded-full bg-white/20"} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex flex-wrap gap-2">
                {["Next.js", "Supabase", "Design System"].map((tag) => (
                  <Badge key={tag} variant="outline" className="ds-token-badge rounded-xl px-3 py-1.5 text-xs font-semibold">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a href="#" className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-premium-mesh py-3 text-center text-xs font-bold text-slate-950 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-default)] hover:scale-[1.015] focus-visible:ring-2 focus-visible:ring-ring/50">
                  <ExternalLink className="size-3.5" />
                  데모
                </a>
                <a href="#" className="flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 py-3 text-center text-xs font-semibold text-muted-foreground transition-colors duration-[var(--duration-fast)] ease-[var(--ease-default)] hover:bg-white/[0.08] hover:text-white focus-visible:ring-2 focus-visible:ring-ring/50">
                  <Github className="size-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </aside>
        </div>
      </SpecimenFrame>
    </section>
  )
}
