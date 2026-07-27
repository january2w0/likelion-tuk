import type { ReactNode } from "react";
import { ArrowDown, CheckCircle2, FlaskConical } from "lucide-react";

import { LinkButton } from "./link-button";
import { designSystemGroups, designSystemSections } from "../_data/foundations";

type DesignSystemSection = {
  id: string;
  label: string;
  title?: string;
  index?: string;
  group?: string;
};

const shellCopy = {
  core: {
    eyebrow: "Core · production standard",
    title: "LIKELION TUK의 화면 기준.",
    description:
      "색, 글자, 간격, 상태와 페이지 문법을 한곳에서 검수합니다. 이후의 소개·프로젝트·문서·운영 화면은 이 기준을 공유하고, 반복 근거가 없는 연출은 Lab에 남깁니다.",
    linkHref: "/design-system/lab",
    linkLabel: "실험실 보기",
  },
  lab: {
    eyebrow: "CANDIDATE & LIKELION TUK DESIGN LAB",
    title: "후보는 정제하고, 실험은 선명하게.",
    description:
      "Candidate는 방향이 좋지만 세부 계약이 열려 있는 패턴이고, Lab은 강한 시각 자극과 기술 선택을 검증하는 공간입니다. 둘 다 낮은 품질을 뜻하지 않습니다.",
    linkHref: "/design-system",
    linkLabel: "Core 기준으로 돌아가기",
  },
} as const;

const coreContracts = [
  ["인상", "차가운 제품 표면 위에 학생들의 실제 기록과 산출물을 둡니다."],
  [
    "증거",
    "장식보다 프로젝트, 세션, 사람, 문서와 다음 행동을 먼저 보여줍니다.",
  ],
  [
    "제한",
    "강한 시각 연출은 한 화면에 하나만 허용하고 반복 요소에는 쓰지 않습니다.",
  ],
] as const;

const groupLabel: Record<string, string> = {
  Lab: "실험",
  Candidate: "검증 후보",
};

function getGroups(
  mode: keyof typeof shellCopy,
  sections: readonly DesignSystemSection[],
) {
  if (mode === "core") {
    return designSystemGroups.map((group) => ({
      ...group,
      sections: group.sectionIds
        .map((id) => sections.find((section) => section.id === id))
        .filter((section): section is DesignSystemSection => Boolean(section)),
    }));
  }

  return Array.from(
    new Set(sections.map((section) => section.group ?? "Lab")),
  ).map((group) => ({
    id: group.toLowerCase(),
    label: groupLabel[group] ?? group,
    description:
      group === "Candidate"
        ? "참조 정합성과 미감은 유효합니다. 범용성·상태·edge case를 더 정제합니다."
        : "한 장면의 자극과 기술적 표현을 맥락·성능·fallback과 함께 검증합니다.",
    sections: sections.filter((section) => (section.group ?? "Lab") === group),
  }));
}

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
  const groups = getGroups(mode, sections);

  return (
    <div className="ds-scope ds-page-bg min-h-screen overflow-x-clip pt-20 pb-20">
      <a
        href="#design-system-content"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-foreground px-3 py-2 text-sm font-semibold whitespace-nowrap text-background transition-transform duration-[var(--duration-fast)] focus:translate-y-0"
      >
        디자인 시스템 본문으로 건너뛰기
      </a>
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <header className="ds-intro">
          <div className="ds-intro-copy">
            <div className="min-w-0">
              <p className="ds-system-label">{copy.eyebrow}</p>
              <h1 className="ds-display-title">
                {mode === "core" ? (
                  <>
                    <span>LIKELION TUK의</span>
                    <span>화면 기준.</span>
                  </>
                ) : (
                  copy.title
                )}
              </h1>
              <p className="ds-intro-description">{copy.description}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <LinkButton
                  href={
                    mode === "core" ? "#principles" : "/design-system#principles"
                  }
                  variant="path"
                  size="path"
                >
                  {mode === "core" ? "기준 살펴보기" : "Core로 돌아가기"}
                  {mode === "core" ? (
                    <ArrowDown data-icon="inline-end" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 data-icon="inline-end" aria-hidden="true" />
                  )}
                </LinkButton>
                {mode === "core" && (
                  <LinkButton
                    href={copy.linkHref}
                    variant="path-secondary"
                    size="path"
                  >
                    <FlaskConical data-icon="inline-start" aria-hidden="true" />
                    {copy.linkLabel}
                  </LinkButton>
                )}
              </div>
            </div>
            {mode === "core" && (
              <dl className="ds-contract-list">
                {coreContracts.map(([term, detail]) => (
                  <div key={term} className="ds-contract-row">
                    <dt>{term}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </header>

        <nav className="ds-section-index" aria-label="디자인 시스템 목차">
          {groups.map((group) => (
            <section key={group.id} className="ds-index-group">
              <div>
                <h2>{group.label}</h2>
                <p>{group.description}</p>
              </div>
              <ol>
                {group.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>
                      <span className="ds-index-number">{section.index}</span>
                      <span>{section.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </nav>

        <nav className="ds-sticky-index" aria-label="디자인 시스템 그룹 이동">
          <div>
            {groups.map((group) => {
              const firstSection = group.sections[0];

              return firstSection ? (
                <a key={group.id} href={`#${firstSection.id}`}>
                  {group.label}
                </a>
              ) : null;
            })}
          </div>
        </nav>

        <div id="design-system-content" className="ds-content">
          {children}
        </div>
      </div>
    </div>
  );
}
