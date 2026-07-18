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
    name: "소개 / 홈",
    icon: LayoutPanelTop,
    route: "/",
    surface: "대표 문장 + 활동 근거 + 프로젝트 진입",
    input: "모집 확인, 프로젝트 탐색, 활동 기록 이동",
    state: "모집 중, 모집 종료, 다음 세션, 공개 산출물",
    output: "동아리 소개, 활동 근거, 참여 또는 탐색 경로",
    reject: "대표 장면 뒤에 실제 활동과 산출물이 이어지지 않는 경우",
  },
  {
    name: "탐색 목록",
    icon: FolderSearch,
    route: "/projects, /archive",
    surface: "검색·필터 + 결과 수 + 비교 목록",
    input: "검색어, 기수, 트랙, 공개 상태",
    state: "선택된 필터, 결과 수, 빈 결과",
    output: "프로젝트 산출물, 세션 기록, 상세 링크",
    reject: "필터만 있고 결과 상태가 없거나 이미지 wall처럼 보이는 경우",
  },
  {
    name: "산출물 카드",
    icon: PanelsTopLeft,
    route: "projects, sessions",
    surface: "비교 가능한 반복 카드",
    input: "상세 열기, 외부 산출물 확인",
    state: "검수 중, 공개, 보관됨",
    output: "데모, 저장소, 발표자료, 팀 정보",
    reject: "mesh fallback, heavy glow, abstract thumbnail이 기본값인 경우",
  },
  {
    name: "상세 + 정보 허브",
    icon: ArrowUpRight,
    route: "/projects/[id], /archive/[id]",
    surface: "읽기 본문 + 고정 메타데이터·행동 허브",
    input: "목록으로, 외부 산출물, 링크 복사",
    state: "공개, 검수 중, 권한 필요",
    output: "문제, 과정, 결과, 팀, 출처 링크",
    reject: "상단 hero 장식이 본문과 metadata보다 먼저 읽히는 경우",
  },
  {
    name: "문서 / 위키",
    icon: FileText,
    route: "/docs, /wiki",
    surface: "검색 가능한 지식 문서",
    input: "검색, 복사, 편집, 인증",
    state: "권한, 저장 중, 복사됨, 오류",
    output: "본문, 코드, 담당자, 변경 문서",
    reject: "문서형 페이지가 카드 쇼케이스처럼 구성되는 경우",
  },
  {
    name: "운영 상태",
    icon: ShieldCheck,
    route: "/admin",
    surface: "기간 + 판단 기준 + 예외 + 다음 행동",
    input: "승인, 검토, 기간 필터",
    state: "주의, 대기, 완료, 실패",
    output: "처리 항목, 변화, 감사 기록",
    reject: "큰 KPI 숫자만 있고 판단 기준과 다음 행동이 없는 경우",
  },
] as const;

const projectRows = [
  ["Campus Map Builder", "13기 · Frontend", "검수 중"],
  ["분실물 알림봇", "13기 · Backend", "공개"],
  ["세션 자료실", "운영진 · Docs", "편집됨"],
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
        index="17"
        eyebrow="operating model"
      />
      <div className="grid gap-6">
        <SpecimenFrame
          title="공통 제품 문법"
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
          title="페이지 유형의 실제 구조"
          description="각 화면은 같은 카드를 반복하지 않고, 사용자가 해야 할 일에 맞는 서로 다른 정보 구조를 가집니다."
          tokens={["home", "explorer", "docs", "admin"]}
        >
          <div className="ds-page-patterns">
            <article className="ds-page-pattern ds-page-pattern-home">
              <div className="ds-pattern-copy">
                <span>소개 / 홈</span>
                <h3>
                  <span>만드는 사람들이 보이는</span>
                  <span>첫 화면</span>
                </h3>
                <p>한 개의 대표 장면 다음에 모집, 세션, 프로젝트와 데모데이의 실제 근거를 연결합니다.</p>
              </div>
              <div className="ds-home-evidence" aria-label="홈 화면에 필요한 활동 근거">
                <div><strong>14기 모집</strong><span>지원 일정과 대상</span></div>
                <div><strong>정규 세션</strong><span>최근 자료와 다음 일정</span></div>
                <div><strong>팀 프로젝트</strong><span>데모와 저장소</span></div>
              </div>
            </article>

            <article className="ds-page-pattern ds-page-pattern-explorer">
              <div className="ds-explorer-toolbar">
                <div>
                  <span>프로젝트 탐색</span>
                  <strong>8개 결과</strong>
                </div>
                <div className="ds-filter-summary" aria-label="적용된 필터">
                  <span>13기</span><span>전체 트랙</span><span>공개 포함</span>
                </div>
              </div>
              <div className="ds-explorer-results">
                {projectRows.map(([name, meta, status]) => (
                  <div key={name}>
                    <strong>{name}</strong>
                    <span>{meta}</span>
                    <Badge variant="outline">{status}</Badge>
                    <ArrowUpRight aria-hidden="true" />
                  </div>
                ))}
              </div>
            </article>

            <div className="ds-page-pattern-pair">
              <article className="ds-page-pattern ds-page-pattern-docs">
                <div className="ds-pattern-copy">
                  <span>문서 / 위키</span>
                  <h3>읽기 흐름과 편집 상태</h3>
                </div>
                <div className="ds-docs-layout">
                  <nav aria-label="문서 예시 목차">
                    <strong>운영 문서</strong>
                    <span>온보딩</span><span>세션 출석 규칙</span><span>프로젝트 검수</span>
                  </nav>
                  <div>
                    <strong>세션 출석 규칙</strong>
                    <p>마지막 수정 2026.03.14 · 운영진만 편집</p>
                    <span>저장됨</span>
                  </div>
                </div>
              </article>

              <article className="ds-page-pattern ds-page-pattern-admin">
                <div className="ds-pattern-copy">
                  <span>운영 화면</span>
                  <h3>예외부터 확인하는 검토 목록</h3>
                </div>
                <dl>
                  <div><dt>지원서 검토</dt><dd>14건 대기</dd></div>
                  <div><dt>프로젝트 공개</dt><dd>3건 확인</dd></div>
                  <div><dt>문서 오류</dt><dd>1건 수정 필요</dd></div>
                </dl>
              </article>
            </div>
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="패턴 구성표"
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
                        구조
                      </span>
                      <br />
                      {pattern.surface}
                    </p>
                    <p>
                      <span className="font-mono text-[10px] uppercase text-primary">
                        입력
                      </span>
                      <br />
                      {pattern.input}
                    </p>
                    <p>
                      <span className="font-mono text-[10px] uppercase text-primary">
                        상태
                      </span>
                      <br />
                      {pattern.state}
                    </p>
                  </div>
                  <div className="grid gap-2 text-sm leading-6">
                    <p className="text-muted-foreground">
                      <span className="font-mono text-[10px] uppercase text-secondary">
                        결과
                      </span>
                      <br />
                      {pattern.output}
                    </p>
                    <p className="text-muted-foreground/70">
                      <span className="font-mono text-[10px] uppercase text-muted-foreground">
                        제외 조건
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
          title="페이지 전용 시각 패턴"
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
                  제한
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
