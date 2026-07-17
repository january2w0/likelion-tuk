import type { ReactNode } from "react";
import { CheckCircle2, FileText, Search, ShieldCheck } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { coverageChecklist, designSystemSections } from "../_data/foundations";

type DesignSystemSection = {
  id: string;
  label: string;
};

const shellCopy = {
  core: {
    eyebrow: "LIKELION TUK DESIGN SYSTEM",
    title: "작게 유지되는 제품 기준.",
    description:
      "이 페이지는 프로젝트, 세션, 멤버, 문서가 쌓이는 작은 캠퍼스 운영 제품을 위한 기준만 남깁니다. 반복 primitive와 실제 제품 표면은 Core에 두고, 강한 연출과 일회성 장면은 Lab으로 분리합니다.",
    linkHref: "/design-system/lab",
    linkLabel: "Lab 보기",
  },
  lab: {
    eyebrow: "LIKELION TUK DESIGN LAB",
    title: "실험은 격리해서 본다.",
    description:
      "살릴 가치가 있는 모션, mockup, 복합 패턴을 보관하는 페이지입니다. 여기의 요소는 승격 기준을 통과하기 전까지 production 기준이 아닙니다.",
    linkHref: "/design-system",
    linkLabel: "Core 기준으로 돌아가기",
  },
} as const;

const principles = [
  ["Input", "검색, 필터, 편집, 복사처럼 사용자가 조작하는 표면을 먼저 둔다."],
  ["State", "선택됨, 검수 중, 권한 필요, 저장됨처럼 현재 상태를 남긴다."],
  ["Output", "산출물, 문서, 링크, 기록처럼 결과와 증거가 화면에 보여야 한다."],
  [
    "Limit",
    "강한 visual은 한 화면에 하나만 쓰고 반복 카드에는 적용하지 않는다.",
  ],
] as const;

const surfaceRows = [
  ["Project", "Campus Map Builder", "검수 중"],
  ["Docs", "세션 출석 규칙", "편집됨"],
  ["Archive", "데모데이 발표자료", "공개"],
] as const;

export function DesignSystemShell({
  children,
  mode = "core",
  sections = designSystemSections,
}: {
  children: ReactNode;
  mode?: keyof typeof shellCopy;
  sections?: readonly DesignSystemSection[];
}) {
  const copy = shellCopy[mode];

  return (
    <div className="ds-page-bg min-h-screen overflow-x-clip pt-24 pb-16">
      <div className="container relative z-10 mx-auto max-w-6xl px-4">
        <header className="mb-10 border-b border-border pb-9">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase text-secondary">
                {copy.eyebrow}
              </p>
              <h1 className="mt-4 max-w-3xl break-keep text-[clamp(2.05rem,4vw,3.35rem)] font-semibold leading-[1.06] text-foreground text-balance">
                {copy.title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground text-pretty">
                {copy.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#colors"
                  className={cn(buttonVariants({ variant: "path", size: "path" }))}
                >
                  Core 기준 보기
                  <CheckCircle2 data-icon="inline-end" />
                </a>
                <a
                  href={copy.linkHref}
                  className={cn(
                    buttonVariants({ variant: "path-secondary", size: "path" }),
                  )}
                >
                  {copy.linkLabel}
                </a>
              </div>
            </div>
            <div className="ds-surface rounded-lg p-4 elevation-1">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase text-secondary">
                    Core surface
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    입력, 상태, 결과를 먼저 확인
                  </p>
                </div>
                <span className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-muted text-secondary">
                  <ShieldCheck className="size-4" />
                </span>
              </div>
              <label className="mt-4 flex h-10 items-center gap-2 rounded-md border border-border bg-input/70 px-3 text-sm text-muted-foreground focus-within:border-primary/45">
                <Search className="size-4" />
                <span className="sr-only">디자인 시스템 검색</span>
                <input
                  className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground/70"
                  placeholder="프로젝트, 문서, 상태 검색"
                />
              </label>
              <div className="mt-4 divide-y divide-border rounded-md border border-border bg-muted/35">
                {surfaceRows.map(([type, title, state]) => (
                  <div
                    key={title}
                    className="grid grid-cols-[72px_1fr_auto] items-center gap-3 px-3 py-2.5"
                  >
                    <span className="font-mono text-[10px] uppercase text-muted-foreground">
                      {type}
                    </span>
                    <span className="truncate text-sm text-foreground">
                      {title}
                    </span>
                    <span className="rounded-sm border border-secondary/25 bg-secondary/10 px-2 py-1 text-[10px] font-medium text-secondary">
                      {state}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-2">
                {principles.map(([name, detail]) => (
                  <div key={name} className="grid grid-cols-[64px_1fr] gap-3">
                    <span className="font-mono text-[10px] uppercase text-primary">
                      {name}
                    </span>
                    <span className="text-xs leading-5 text-muted-foreground">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>

        <section className="mb-8 grid border-y border-border md:grid-cols-2 lg:grid-cols-4">
          {coverageChecklist.map((item) => (
            <div
              key={item.name}
              className="min-w-0 border-b border-border px-0 py-4 md:px-5 lg:border-r lg:border-b-0 last:lg:border-r-0"
            >
              <div className="mb-2 flex items-center gap-2">
                <FileText className="size-3.5 text-secondary" />
                <span className="text-sm font-semibold text-foreground">
                  {item.name}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </section>

        <nav className="sticky top-16 z-20 -mx-4 mb-14 overflow-x-auto border-y border-border bg-background/94 px-4 backdrop-blur-sm">
          <div className="flex min-w-max items-center gap-1 py-2">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-md px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-[var(--duration-fast)] hover:bg-accent/45 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {section.label}
              </a>
            ))}
          </div>
        </nav>

        <main className="flex flex-col gap-20">{children}</main>
      </div>
    </div>
  );
}
