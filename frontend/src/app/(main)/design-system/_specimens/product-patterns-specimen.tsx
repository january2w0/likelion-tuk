import {
  ArrowUpRight,
  FileText,
  FolderSearch,
  LayoutPanelTop,
  PanelsTopLeft,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { SectionHeader } from "../_components/section-header";
import { SpecimenFrame } from "../_components/specimen-frame";

const productGrammar = [
  ["Input", "검색어, 기수/트랙 필터, 문서 탐색, 위키 편집 인증"],
  ["State", "선택됨, 결과 없음, 권한 필요, 저장 중, 검수 중, 공개됨"],
  [
    "Output",
    "프로젝트 산출물, GitHub/demo 링크, 세션 자료, 멤버 프로필, 편집된 문서",
  ],
] as const;

const productPatterns = [
  {
    name: "Page Shell",
    icon: LayoutPanelTop,
    route: "all main routes",
    surface: "page title + scope copy + primary route action",
    input: "navigation or primary CTA",
    state: "current route, auth/scope, loading boundary",
    output: "next section preview or route result",
    reject: "페이지마다 별도 glow, orb, hero 장식을 추가하는 경우",
  },
  {
    name: "Explorer",
    icon: FolderSearch,
    route: "/projects, /archive",
    surface: "search/filter + result list",
    input: "keyword, cohort, track, status",
    state: "selected filter, result count, empty",
    output: "artifact cards, session records, detail links",
    reject: "필터만 있고 결과 상태가 없거나 이미지 wall처럼 보이는 경우",
  },
  {
    name: "Artifact Card",
    icon: PanelsTopLeft,
    route: "projects, sessions",
    surface: "repeatable card for comparison",
    input: "open detail, external link",
    state: "review, published, archived",
    output: "demo, repository, slides, team metadata",
    reject: "mesh fallback, heavy glow, abstract thumbnail이 기본값인 경우",
  },
  {
    name: "Detail + Info Hub",
    icon: ArrowUpRight,
    route: "/projects/[id], /archive/[id]",
    surface: "article body + sticky metadata/action hub",
    input: "back, external action, copy link",
    state: "published, pending, permission",
    output: "problem, process, result, team, source links",
    reject: "상단 hero 장식이 본문과 metadata보다 먼저 읽히는 경우",
  },
  {
    name: "Docs/Wiki Surface",
    icon: FileText,
    route: "/docs, /wiki",
    surface: "searchable knowledge base",
    input: "search, copy, edit, auth",
    state: "permission, saving, copied, error",
    output: "article, code, profile rows, changed document",
    reject: "문서형 페이지가 카드 쇼케이스처럼 구성되는 경우",
  },
  {
    name: "Admin Status",
    icon: ShieldCheck,
    route: "/admin",
    surface: "period + trend + exceptions + next action",
    input: "approve, review, filter period",
    state: "warning, pending, success, failed",
    output: "handled item, metric, audit row",
    reject: "큰 KPI 숫자만 있고 판단 기준과 다음 행동이 없는 경우",
  },
] as const;

const surfaceExamples = [
  {
    title: "Project Explorer",
    meta: "13기 · 프론트엔드 · 검수 중",
    rows: ["Campus Map Builder", "분실물 알림봇", "세션 자료실"],
    result: "8개 결과",
  },
  {
    title: "Wiki Directory",
    meta: "권한 필요 · 최근 수정 2건",
    rows: ["운영진 온보딩", "세션 출석 규칙", "프로젝트 검수 체크"],
    result: "편집 대기",
  },
  {
    title: "Admin Review",
    meta: "2026 Spring · pending",
    rows: ["지원서 14건", "프로젝트 공개 3건", "문서 오류 1건"],
    result: "다음 행동 4",
  },
] as const;

const localOnlyPatterns = [
  "Hero typing, coverflow, one-off track artwork는 Lab 또는 해당 page local component로 둔다.",
  "About/Roadmap처럼 한 화면의 인상을 위한 interaction은 Core primitive로 승격하지 않는다.",
  "Mesh/gradient text는 product evidence가 없는 placeholder를 가리는 용도로 반복하지 않는다.",
] as const;

export function ProductPatternsSpecimen() {
  return (
    <section>
      <SectionHeader
        title="Product Patterns"
        id="product-patterns"
        index="16"
        eyebrow="operating model"
      />
      <div className="grid gap-6">
        <SpecimenFrame
          title="Design thesis"
          description="LIKELION TUK는 랜딩 페이지가 아니라 프로젝트, 세션, 멤버, 문서가 쌓이는 작은 캠퍼스 운영 제품입니다."
          tokens={["input", "state", "output"]}
        >
          <div className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {productGrammar.map(([label, value]) => (
              <div key={label} className="min-w-0 px-0 py-4 md:px-5">
                <p className="font-mono text-[10px] font-semibold uppercase text-primary">
                  {label}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="Route-backed surfaces"
          description="아래 정도의 실제 정보 밀도가 있어야 제품 패턴 후보로 봅니다. 장식은 이 뒤에 붙습니다."
          tokens={["evidence first", "no placeholder mesh"]}
        >
          <div className="grid gap-3 lg:grid-cols-3">
            {surfaceExamples.map((surface) => (
              <article
                key={surface.title}
                className="ds-surface rounded-lg p-4 elevation-1"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {surface.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {surface.meta}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="rounded-md border-primary/20 bg-primary/10 text-[10px] text-primary"
                  >
                    {surface.result}
                  </Badge>
                </div>
                <div className="mt-4 grid gap-2">
                  {surface.rows.map((row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between gap-3 rounded-md border border-border bg-muted/60 px-3 py-2"
                    >
                      <span className="truncate text-xs text-muted-foreground">
                        {row}
                      </span>
                      <span className="size-1.5 rounded-full bg-primary" />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="Promotion map"
          description="작은 프로젝트에서는 새 컴포넌트보다 이 기준표가 더 중요합니다. 기준을 통과한 뒤에만 재사용 컴포넌트로 분리합니다."
          tokens={["Core", "Candidate", "Lab"]}
        >
          <div className="divide-y divide-border">
            {productPatterns.map((pattern) => {
              const Icon = pattern.icon;

              return (
                <div
                  key={pattern.name}
                  className="grid gap-4 py-5 first:pt-0 last:pb-0 xl:grid-cols-[180px_1fr_1fr]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/60 dark:bg-secondary/10 text-primary">
                        <Icon className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-foreground">
                          {pattern.name}
                        </h3>
                        <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                          {pattern.route}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-2 text-sm leading-6 text-muted-foreground sm:grid-cols-3 xl:grid-cols-1">
                    <p>
                      <span className="font-mono text-[10px] uppercase text-primary">
                        Surface
                      </span>
                      <br />
                      {pattern.surface}
                    </p>
                    <p>
                      <span className="font-mono text-[10px] uppercase text-primary">
                        Input
                      </span>
                      <br />
                      {pattern.input}
                    </p>
                    <p>
                      <span className="font-mono text-[10px] uppercase text-primary">
                        State
                      </span>
                      <br />
                      {pattern.state}
                    </p>
                  </div>
                  <div className="grid gap-2 text-sm leading-6">
                    <p className="text-muted-foreground">
                      <span className="font-mono text-[10px] uppercase text-secondary">
                        Output
                      </span>
                      <br />
                      {pattern.output}
                    </p>
                    <p className="text-muted-foreground/70">
                      <span className="font-mono text-[10px] uppercase text-muted-foreground">
                        Reject when
                      </span>
                      <br />
                      {pattern.reject}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="Local-only visual patterns"
          description="한 페이지의 인상을 만드는 연출은 필요하지만, 디자인 시스템 기준처럼 반복하지 않습니다."
          tokens={["Lab", "Local"]}
        >
          <ul className="grid gap-3">
            {localOnlyPatterns.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-6 text-muted-foreground"
              >
                <Badge
                  variant="outline"
                  className="mt-0.5 h-5 rounded-md border-secondary/30 bg-secondary/70 px-2 text-[10px] text-secondary-foreground dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary"
                >
                  limit
                </Badge>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SpecimenFrame>
      </div>
    </section>
  );
}
