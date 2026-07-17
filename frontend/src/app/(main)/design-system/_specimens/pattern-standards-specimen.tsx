import { AlertTriangle, CheckCircle2, FlaskConical, PackageCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"
import { TokenTable } from "../_components/token-table"

const lifecycleRows = [
  {
    status: "Core",
    icon: PackageCheck,
    tone: "border-primary/25 bg-primary/10 text-primary",
    meaning: "홈페이지와 주요 라우트에서 바로 써도 되는 production 기준",
    examples: "Button, Input, Badge, Card surface, Link, Empty state",
  },
  {
    status: "Candidate",
    icon: CheckCircle2,
    tone: "border-secondary/30 bg-secondary/70 text-secondary-foreground dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary",
    meaning: "실제 화면에서 검증 중인 제품 패턴. 구조와 금지 조건을 함께 문서화",
    examples: "Project card, Member card, Docs shell, Wiki row",
  },
  {
    status: "Lab",
    icon: FlaskConical,
    tone: "border-chart-5/15 bg-chart-5/5 text-chart-5",
    meaning: "살릴 수는 있지만 기준으로 쓰면 톤을 흔드는 실험",
    examples: "Brand surface, Coverflow, Hero typing, Carousel modal",
  },
  {
    status: "Reject",
    icon: AlertTriangle,
    tone: "border-border bg-muted text-muted-foreground",
    meaning: "제품 표면 없이 장식만 있거나, 한 화면의 연출을 기준처럼 반복하려는 패턴",
    examples: "Legacy glow card, duplicated filter pill, one-off mock screen",
  },
] as const

const patternDecisionRows = [
  {
    name: "Home motion",
    decision: "Lab",
    keep: "브랜드 인상을 만드는 히어로/전환 아이디어",
    limit: "홈페이지에서는 한 화면에 하나의 대표 모션만 허용한다.",
  },
  {
    name: "Brand surfaces",
    decision: "Lab",
    keep: "대표 CTA와 산출물 fallback에 쓸 수 있는 시그니처 표면",
    limit: "Core primitive의 기본 배경으로 쓰지 않는다.",
  },
  {
    name: "Project card",
    decision: "Candidate",
    keep: "프로젝트 맥락, 산출물, 기술 스택이 한 번에 읽히는 구조",
    limit: "브라우저 mockup과 과한 glow는 Lab에 둔다.",
  },
  {
    name: "Member card",
    decision: "Candidate",
    keep: "사람, 역할, 파트, 링크를 압축해서 보여주는 반복 카드",
    limit: "프로필 장식보다 정보 계층을 먼저 고정한다.",
  },
  {
    name: "Dashboard cards",
    decision: "Candidate",
    keep: "운영 수치, 기간, 추세, 상태를 같은 밀도로 보여주는 관리 표면",
    limit: "KPI 숫자만 있는 장식 카드로 승격하지 않는다.",
  },
  {
    name: "Archive patterns",
    decision: "Lab",
    keep: "세션 기록, 산출물 탐색, 필터 조합에서 필요한 화면 구조",
    limit: "실제 썸네일과 데이터 계약이 없으면 Core 기준으로 올리지 않는다.",
  },
  {
    name: "Detail layout",
    decision: "Candidate",
    keep: "프로젝트/세션 상세의 본문, 메타, 사이드 액션 배치",
    limit: "상단 hero 장식보다 읽기 흐름과 액션 위치를 먼저 고정한다.",
  },
  {
    name: "Docs shell",
    decision: "Candidate",
    keep: "사이드바, 본문, 목차, 이전/다음 이동의 문서 읽기 구조",
    limit: "실제 데이터 계약이 없는 큰 화면 mock은 기준으로 승격하지 않는다.",
  },
  {
    name: "Wiki shell",
    decision: "Candidate",
    keep: "권한, 검색, 편집 상태가 드러나는 내부 지식베이스 구조",
    limit: "카드 쇼케이스가 아니라 데이터베이스 흐름으로 검증한다.",
  },
  {
    name: "Composite patterns",
    decision: "Lab",
    keep: "여러 후보 패턴을 한 화면에서 조합해보는 검토용 구성",
    limit: "조합 자체를 production 템플릿으로 복사하지 않는다.",
  },
] as const

const promotionChecks = [
  "두 개 이상의 실제 화면에서 반복되거나, 한 화면이라도 제품 핵심 행동을 담당한다.",
  "입력, 상태, 결과 중 최소 두 가지를 명확히 보여준다.",
  "기존 primitive 조합으로 해결되지 않는 화면 문법이 있다.",
  "사용 상태, 금지 조건, local-only 여부를 한 문장으로 설명할 수 있다.",
  "모바일, 키보드 focus, loading/empty/error 상태가 검수됐다.",
] as const

export function PatternStandardsSpecimen() {
  return (
    <section>
      <SectionHeader title="Pattern Promotion Model" id="pattern-standards" index="17" eyebrow="governance" />
      <div className="grid gap-6">
        <SpecimenFrame
          title="Lifecycle"
          description="좋은 UI를 모두 기준으로 올리지 않습니다. 상태를 나눠서 production 기준과 실험을 분리합니다."
          tokens={["Core", "Candidate", "Lab", "Reject"]}
        >
          <TokenTable
            rows={lifecycleRows}
            getRowKey={(row) => row.status}
            columns={[
              {
                header: "Status",
                render: (row) => {
                  const Icon = row.icon

                  return (
                    <Badge variant="outline" className={`gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${row.tone}`}>
                      <Icon className="size-3.5" />
                      {row.status}
                    </Badge>
                  )
                },
              },
              { header: "Meaning", render: (row) => <span className="text-muted-foreground">{row.meaning}</span> },
              { header: "Examples", render: (row) => <span className="font-mono text-xs text-muted-foreground/80">{row.examples}</span> },
            ]}
          />
        </SpecimenFrame>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <SpecimenFrame
            title="Promotion checklist"
            description="이 항목을 통과하지 못하면 Core가 아니라 Candidate 또는 Lab에 남깁니다."
            tokens={["gate"]}
          >
            <ol className="grid gap-3">
              {promotionChecks.map((item, index) => (
                <li key={item} className="grid grid-cols-[2rem_1fr] gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="flex size-8 items-center justify-center rounded-md border border-border bg-secondary/60 dark:bg-secondary/10 font-mono text-[11px] text-primary">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </SpecimenFrame>

          <SpecimenFrame
            title="Current pattern decisions"
            description="기존 specimen 중 살릴 것과 격리할 것을 먼저 분류합니다."
            tokens={["decision log"]}
          >
            <div className="divide-y divide-border">
              {patternDecisionRows.map((row) => (
                <div key={row.name} className="grid gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[130px_1fr]">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{row.name}</p>
                    <Badge
                      variant="outline"
                      className={
                        row.decision === "Lab"
                          ? "mt-2 rounded-md border-chart-5/15 bg-chart-5/5 text-[10px] text-chart-5"
                          : "mt-2 rounded-md border-secondary/30 bg-secondary/70 text-[10px] text-secondary-foreground dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary"
                      }
                    >
                      {row.decision}
                    </Badge>
                  </div>
                  <div className="grid gap-2 text-sm leading-relaxed">
                    <p className="text-muted-foreground">{row.keep}</p>
                    <p className="text-muted-foreground/60">{row.limit}</p>
                  </div>
                </div>
              ))}
            </div>
          </SpecimenFrame>
        </div>
      </div>
    </section>
  )
}
