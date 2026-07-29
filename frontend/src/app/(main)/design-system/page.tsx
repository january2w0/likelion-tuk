import Link from "next/link"
import type { CSSProperties } from "react"
import {
  Code2,
  FlaskConical,
  LayoutGrid,
  Library,
} from "lucide-react"

import { CorePrimitiveStandards } from "./_client-specimens/core-primitive-standards"
import { DesignSystemRail } from "./_components/design-system-rail"
import {
  breakpointStandards,
  statusColorStandards,
  surfaceColorStandards,
  depthStandards,
  iconStandards,
  interactionStandards,
  layoutStandards,
  motionStandards,
  radiusStandards,
  spacingStandards,
  typeStandards,
} from "./_data/core-system"
import styles from "./design-system-v2.module.css"

const navigation = [
  {
    id: "foundations",
    label: "기초 체계",
    items: [
      ["surface-standard", "Surface"],
      ["color-standard", "Color"],
      ["type-standard", "Typography"],
      ["space-standard", "Spacing"],
      ["layout-standard", "Layout"],
      ["shape-standard", "Shape & depth"],
    ],
  },
  {
    id: "components",
    label: "컴포넌트",
    items: [
      ["standard-actions", "Button"],
      ["standard-fields", "Input"],
      ["standard-selection", "Tabs"],
      ["standard-status", "Badge"],
      ["standard-feedback", "Empty"],
      ["standard-links", "Link"],
      ["standard-data", "Table"],
      ["standard-overlay", "Dialog"],
    ],
  },
  {
    id: "behavior",
    label: "상태와 반응",
    items: [
      ["interaction-standard", "Interaction"],
      ["access-standard", "Access"],
      ["motion-standard", "Motion"],
      ["responsive-standard", "Responsive"],
    ],
  },
] as const

const overviewItems = [
  {
    href: "#surface-standard",
    index: "01",
    label: "Surface",
    title: "세 가지 장면",
    description: "Stage, Workbench, Sheet의 역할과 대비를 먼저 봅니다.",
    kind: "surface",
    count: "03 MODES",
  },
  {
    href: "#color-standard",
    index: "02",
    label: "Colors",
    title: "의미가 있는 색",
    description: "같은 semantic role을 밝고 어두운 표면에서 비교합니다.",
    kind: "color",
    count: "02 THEMES",
  },
  {
    href: "#type-standard",
    index: "03",
    label: "Typography",
    title: "읽기와 표현의 위계",
    description: "한국어, display, code가 맡는 역할을 한 흐름으로 봅니다.",
    kind: "type",
    count: "09 ROLES",
  },
  {
    href: "#components",
    index: "04",
    label: "Components",
    title: "실제 구현 시편",
    description: "공용 UI의 preview, variant, state와 수치를 이어서 확인합니다.",
    kind: "component",
    count: "08 UNITS",
  },
  {
    href: "#behavior",
    index: "05",
    label: "Behavior",
    title: "상태와 반응 기준",
    description: "focus, access, motion, responsive를 완료 조건으로 다룹니다.",
    kind: "behavior",
    count: "04 RULES",
  },
  {
    href: "/design-system/lab",
    index: "06",
    label: "Component Lab",
    title: "조합과 경계 실험",
    description: "Core를 조합한 실제 화면 단위의 source와 boundary를 검증합니다.",
    kind: "lab",
    count: "OPEN LAB",
  },
] as const

const behaviorRequirements = [
  ["Semantics", "행동은 button, 이동은 Link, 데이터 비교는 table을 사용합니다."],
  ["Focus", "모든 조작 요소는 2px focus-visible outline과 2px offset을 가집니다."],
  ["Forms", "label·name·autocomplete를 제공하고 오류는 해당 field 바로 뒤에 둡니다."],
  ["Async", "변경 결과는 aria-live, 진행 중 control은 aria-busy로 전달합니다."],
  ["Content", "빈 값, 긴 이름, 좁은 폭에서도 정보와 다음 행동을 잃지 않습니다."],
  ["Motion", "reduced motion에서 이동을 제거하고 같은 정보 구조를 유지합니다."],
] as const

type ColorContractValue =
  | (typeof surfaceColorStandards)[number]["sheet" | "workbench"]
  | (typeof statusColorStandards)[number]["sheet" | "workbench"]

function ColorContractCell({ mode, item }: { mode: "SHEET" | "WORKBENCH"; item: ColorContractValue }) {
  const previewStyle = {
    "--contract-color": item.preview,
    "--contract-surface": item.surface,
    "--contract-foreground": item.foreground,
  } as CSSProperties

  return (
    <div className={styles.colorContractCell} style={previewStyle} role="cell">
      <div className={styles.colorContractMeta}>
        <span>{mode}</span>
        <code>{item.token}</code>
      </div>
      <div className={styles.colorContractPreview} data-kind={item.kind}>
        {item.kind === "text" ? <strong>Ag <span>한글</span></strong> : null}
        {item.kind === "border" ? <i aria-hidden="true" /> : null}
        {item.kind === "action" ? <strong>대표 행동</strong> : null}
        {item.kind === "subtle" ? <span>Selected</span> : null}
        {item.kind === "focus" ? <span>Focus</span> : null}
        {item.kind === "status" ? <span><i aria-hidden="true" /> Status</span> : null}
      </div>
      <code className={styles.colorContractValue}>{item.value}</code>
    </div>
  )
}

function SectionHeader({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <header className={styles.sectionHeader}>
      <div className={styles.sectionKicker}>
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <div className={styles.sectionHeadingCopy}>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </header>
  )
}

function OverviewVisual({ kind }: { kind: (typeof overviewItems)[number]["kind"] }) {
  if (kind === "surface") {
    return (
      <div className={styles.overviewSurfaces} aria-hidden="true">
        <span>STAGE</span><span>WORK</span><span>SHEET</span>
      </div>
    )
  }

  if (kind === "color") {
    return (
      <div className={styles.overviewColors} aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => <span key={index} />)}
      </div>
    )
  }

  if (kind === "type") {
    return (
      <div className={styles.overviewType} aria-hidden="true">
        <strong>Ag</strong><span>한글</span><code>mono_12</code>
      </div>
    )
  }

  if (kind === "component") {
    return (
      <div className={styles.overviewComponents} aria-hidden="true">
        <span>Button</span><span>Input</span><span>Status</span>
      </div>
    )
  }

  if (kind === "behavior") {
    return (
      <div className={styles.overviewBehavior} aria-hidden="true">
        <span><i /></span><span><i /></span><span><i /></span>
      </div>
    )
  }

  return (
    <div className={styles.overviewLab} aria-hidden="true">
      <Code2 /><span>PREVIEW / CODE / BOUNDARY</span>
    </div>
  )
}

function ExhibitHeading({
  index,
  title,
  description,
}: {
  index: string
  title: string
  description: string
}) {
  return (
    <header className={styles.exhibitHeading}>
      <span>{index}</span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </header>
  )
}

function DefinitionIndex({
  label,
  items,
}: {
  label: string
  items: ReadonlyArray<readonly [string, string]>
}) {
  return (
    <nav className={styles.definitionIndex} aria-label={`${label} 세부 목차`}>
      <span>{label}</span>
      <div>
        {items.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
      </div>
    </nav>
  )
}

export default function DesignSystemPage() {
  return (
    <div className={styles.page} data-surface="stage">
      <a href="#system-content" className={styles.skipLink}>
        디자인 시스템 본문으로 이동
      </a>

      <div className={styles.systemShell}>
        <DesignSystemRail groups={navigation} />

        <main id="system-content" className={styles.content}>
          <header className={styles.hero}>
            <div className={styles.heroInner}>
              <div className={styles.heroStatus}>
                <i className={styles.statusDot} aria-hidden="true" />
                <span>DESIGN SYSTEM / CORE</span>
                <time dateTime="2026-07-27">2026.07</time>
              </div>
              <div className={styles.heroGrid}>
                <div>
                  <h1><span>Design System</span></h1>
                  <p className={styles.heroLead}>
                    LIKELION TUK의 실제 토큰, 공용 컴포넌트와 필수 상태를 한 페이지에서 비교합니다.
                  </p>
                </div>
                <div className={styles.heroActions}>
                  <a href="#system-overview" className={styles.primaryLink}>Reference 보기</a>
                  <Link href="/design-system/lab" className={styles.secondaryLink}>
                    <FlaskConical aria-hidden="true" /> Component Lab
                  </Link>
                </div>
              </div>
            </div>

            <nav id="system-overview" className={styles.overviewGrid} aria-label="디자인 시스템 구성">
              {overviewItems.map((item) => (
                <Link key={item.href} href={item.href} className={styles.overviewCard}>
                  <div className={styles.overviewCardMeta}>
                    <span>{item.index} / {item.label}</span>
                    <span>{item.count}</span>
                  </div>
                  <OverviewVisual kind={item.kind} />
                  <div className={styles.overviewCardCopy}>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                </Link>
              ))}
            </nav>
          </header>

          <section id="foundations" className={styles.section}>
            <SectionHeader
              index="01"
              eyebrow="Foundations"
              title="값을 고르고, 그대로 씁니다."
              description="색·글자·간격·경계·레이아웃을 역할과 실제 값으로 함께 고정합니다. 비슷해 보이는 임의값은 Core에 추가하지 않습니다."
            />

            <DefinitionIndex
              label="FOUNDATION REFERENCE"
              items={[
                ["surface-standard", "Surface"],
                ["color-standard", "Color"],
                ["type-standard", "Typography"],
                ["space-standard", "Spacing"],
                ["layout-standard", "Layout"],
                ["shape-standard", "Shape & depth"],
              ]}
            />

            <div id="surface-standard" className={styles.foundationExhibit}>
              <ExhibitHeading
                index="F-01"
                title="Surface / Three modes"
                description="콘텐츠의 목적에 따라 Stage, Workbench, Sheet를 고릅니다. 같은 페이지 안에서도 역할이 바뀔 때만 표면을 전환합니다."
              />
              <div className={styles.surfaceTrio}>
                <article className={styles.stageSurface}>
                  <div className={styles.surfaceMeta}><span>STAGE</span><code>--sys-stage</code></div>
                  <div className={styles.stageType}>
                    <strong>상상을<br />코드로.</strong>
                    <p>브랜드 hero · signature scene</p>
                  </div>
                </article>
                <article className={styles.workbenchSurface}>
                  <div className={styles.surfaceMeta}><span>WORKBENCH</span><code>--sys-workbench</code></div>
                  <div className={styles.workbenchType}>
                    <strong>찾고, 읽고,<br />실행합니다.</strong>
                    <p>문서 · 콘솔 · 운영 도구</p>
                  </div>
                </article>
                <article className={styles.sheetSurface}>
                  <div className={styles.surfaceMeta}><span>SHEET</span><code>--sys-sheet</code></div>
                  <div className={styles.sheetType}>
                    <strong>사람과 기록을<br />또렷하게.</strong>
                    <p>위키 · 목록 · 상세 기록</p>
                  </div>
                </article>
              </div>
            </div>

            <div id="color-standard" className={styles.foundationExhibit}>
              <ExhibitHeading
                index="F-02"
                title="Color / Semantic values"
                description="같은 역할을 Sheet와 Workbench에서 한 행으로 비교합니다. 색상은 속성·역할·강조도에 맞는 token으로 선택합니다."
              />
              <div className={styles.colorContractTable} role="table" aria-label="표면별 semantic color 비교">
                <div className={styles.colorContractHeader} role="row">
                  <span role="columnheader">ROLE / USE</span><span role="columnheader">SHEET</span><span role="columnheader">WORKBENCH</span>
                </div>
                {surfaceColorStandards.map((row) => (
                  <article key={row.role} className={styles.colorContractRow} role="row">
                    <header role="rowheader"><strong>{row.role}</strong><p>{row.use}</p></header>
                    <ColorContractCell mode="SHEET" item={row.sheet} />
                    <ColorContractCell mode="WORKBENCH" item={row.workbench} />
                  </article>
                ))}
              </div>
              <div className={styles.statusColorContract}>
                <div className={styles.blockHeading}>
                  <h4>STATUS / SEMANTIC ONLY</h4>
                  <p>상태색은 작은 indicator·badge·message에만 사용합니다. Signal Yellow와 브랜드 cyan을 상태 의미로 대체하지 않습니다.</p>
                </div>
                <div className={styles.colorContractTable} role="table" aria-label="표면별 semantic status color 비교">
                  <div className={styles.colorContractHeader} role="row">
                    <span role="columnheader">ROLE / USE</span><span role="columnheader">SHEET</span><span role="columnheader">WORKBENCH</span>
                  </div>
                  {statusColorStandards.map((row) => (
                    <article key={row.role} className={styles.colorContractRow} role="row">
                      <header role="rowheader"><strong>{row.role}</strong><p>{row.use}</p></header>
                      <ColorContractCell mode="SHEET" item={row.sheet} />
                      <ColorContractCell mode="WORKBENCH" item={row.workbench} />
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div id="type-standard" className={styles.foundationExhibit}>
              <ExhibitHeading
                index="F-03"
                title="Type / Composite roles"
                description="한 역할의 크기·두께·줄간격·자간은 함께 사용합니다. 한국어 본문은 Pretendard, display와 영문은 Geist, 코드는 Geist Mono입니다."
              />
              <div className={styles.typeScale}>
                {typeStandards.map((type) => (
                  <article key={type.key} data-type={type.key}>
                    <div>
                      <span>{type.role}</span>
                      <code>{type.token}</code>
                      <small>{type.size} · {type.weight} · {type.leading} · {type.tracking}</small>
                      <small>{type.use}</small>
                    </div>
                    <p>{type.sample}</p>
                  </article>
                ))}
              </div>
            </div>

            <div id="space-standard" className={styles.foundationExhibit}>
              <ExhibitHeading
                index="F-04"
                title="Spacing / 4px core"
                description="2px는 optical correction, 6px는 compact control 내부에만 허용합니다. 일반 layout은 4px 기반 scale을 사용합니다."
              />
              <div className={styles.tokenReferenceGrid}>
                <article>
                  <h4>Spacing scale</h4>
                  <table className={styles.compactTokenTable}>
                    <thead><tr><th>Token</th><th>Value</th><th>Preview</th><th>Use</th></tr></thead>
                    <tbody>
                      {spacingStandards.map((item) => (
                        <tr key={item.token}>
                          <th><code>{item.token}</code></th>
                          <td>{item.value}</td>
                          <td><span className={styles.spacingPreview} style={{ width: `var(${item.token})` }} /></td>
                          <td>{item.use}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </article>
              </div>
            </div>

            <div id="layout-standard" className={styles.foundationExhibit}>
              <ExhibitHeading
                index="F-05"
                title="Layout / Shared frame"
                description="100rem 외곽선과 12열을 공유하고, 읽기 본문은 46rem을 넘기지 않습니다."
              />
              <div className={styles.layoutPair}>
                <div className={styles.gridSpecimen}>
                  <div className={styles.gridDiagram} role="img" aria-label="12열 레이아웃 그리드">
                    {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
                    <strong>CONTENT</strong>
                  </div>
                </div>
                <dl className={styles.metricList}>
                  {layoutStandards.map((item) => (
                    <div key={item.token}>
                      <dt><code>{item.token}</code><span>{item.use}</span></dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div id="shape-standard" className={styles.foundationExhibit}>
              <ExhibitHeading
                index="F-06"
                title="Shape / Rule before shadow"
                description="반복 콘텐츠는 선과 간격으로 구분하고, shadow는 실제로 겹치는 floating surface에만 사용합니다."
              />
              <div className={`${styles.tokenReferenceGrid} ${styles.shapeReferenceGrid}`}>
                <article>
                  <h4>Radius</h4>
                  <div className={styles.radiusReferenceGrid}>
                    {radiusStandards.map((item) => (
                      <div key={item.token}>
                        <span className={styles.radiusPreview} style={{ borderRadius: `var(${item.token})` }} />
                        <code>{item.token}</code><strong>{item.value}</strong><p>{item.use}</p>
                      </div>
                    ))}
                  </div>
                </article>
                <article>
                  <h4>Rule & depth</h4>
                  <table className={`${styles.compactTokenTable} ${styles.depthTokenTable}`}>
                    <thead><tr><th>Token</th><th>Preview</th><th>Value</th><th>Use</th></tr></thead>
                    <tbody>
                      {depthStandards.map((item) => (
                        <tr key={item.token}>
                          <th><code>{item.token}</code></th>
                          <td>
                            <span
                              className={styles.depthPreview}
                              data-kind={item.kind}
                              style={{ "--depth-value": `var(${item.token})` } as CSSProperties}
                              aria-hidden="true"
                            />
                          </td>
                          <td><code className={styles.depthValue}>{item.value}</code></td>
                          <td>{item.use}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </article>
                <article>
                  <h4>Icon</h4>
                  <div className={styles.iconReferenceGrid}>
                    {iconStandards.map((item) => (
                      <div key={item.token}>
                        <LayoutGrid aria-hidden="true" style={{ width: `var(${item.token})`, height: `var(${item.token})` }} />
                        <code>{item.token}</code><strong>{item.value}</strong><p>{item.use}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section id="components" className={styles.section}>
            <SectionHeader
              index="02"
              eyebrow="Components"
              title="문서와 실제 구현이 같습니다."
              description="각 시편은 components/ui를 직접 렌더링합니다. 값이 없는 모형이나 route 전용 표현은 Core 컴포넌트로 문서화하지 않습니다."
            />

            <DefinitionIndex
              label="COMPONENT REFERENCE"
              items={[
                ["standard-actions", "Button"],
                ["standard-fields", "Input"],
                ["standard-selection", "Tabs"],
                ["standard-status", "Badge"],
                ["standard-feedback", "Empty"],
                ["standard-links", "Link"],
                ["standard-data", "Table"],
                ["standard-overlay", "Dialog"],
              ]}
            />

            <CorePrimitiveStandards />
          </section>

          <section id="behavior" className={styles.section}>
            <SectionHeader
              index="03"
              eyebrow="Behavior"
              title="상태와 reflow까지 기준입니다."
              description="기본 모양만 맞는 컴포넌트는 완료가 아닙니다. focus·loading·empty·error·reduced motion과 좁은 화면의 정보 순서를 함께 보장합니다."
            />

            <DefinitionIndex
              label="BEHAVIOR REFERENCE"
              items={[
                ["interaction-standard", "Interaction"],
                ["access-standard", "Access"],
                ["motion-standard", "Motion"],
                ["responsive-standard", "Responsive"],
              ]}
            />

            <article id="interaction-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading
                index="B-01"
                title="Interaction / Core states"
                description="보이는 변화, timing과 접근성 신호를 하나의 상태 계약으로 확인합니다."
              />
              <div className={styles.stateTableWrap}>
                <table className={styles.stateTable}>
                  <caption>Core interaction states</caption>
                  <thead><tr><th>State</th><th>Visual</th><th>Timing</th><th>Accessibility</th></tr></thead>
                  <tbody>
                    {interactionStandards.map((item) => (
                      <tr key={item.state}><th>{item.state}</th><td>{item.visual}</td><td>{item.timing}</td><td>{item.access}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article id="access-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading
                index="B-02"
                title="Access / Required behavior"
                description="semantic, focus, form, async와 content를 구현 완료의 필수 조건으로 둡니다."
              />
              <div className={styles.definitionTableWrap}>
                <table className={styles.definitionTable}>
                  <caption>Required interface behavior</caption>
                  <thead><tr><th>Area</th><th>Requirement</th></tr></thead>
                  <tbody>
                    {behaviorRequirements.map(([area, requirement]) => (
                      <tr key={area}><th>{area}</th><td>{requirement}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article id="motion-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading
                index="B-03"
                title="Motion / Role before duration"
                description="상태 피드백과 Home의 signature scene을 같은 권한으로 취급하지 않습니다."
              />
              <div className={styles.motionMatrix}>
                <div>
                  {motionStandards.map((item) => (
                    <article key={item.name}>
                      <span>{item.name}</span><code>{item.token}</code><strong>{item.duration}</strong>
                      <p>{item.use}</p><small>{item.level}</small>
                    </article>
                  ))}
                </div>
              </div>
            </article>

            <article id="responsive-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading
                index="B-04"
                title="Responsive / Information order"
                description="화면이 좁아져도 비교 구조와 다음 행동을 잃지 않도록 reflow 순서를 고정합니다."
              />
              <div className={styles.definitionTableWrap}>
                <table className={styles.definitionTable}>
                  <caption>Responsive behavior</caption>
                  <thead><tr><th>Range</th><th>Width</th><th>Required behavior</th></tr></thead>
                  <tbody>
                    {breakpointStandards.map((item) => (
                      <tr key={item.name}><th>{item.name}</th><td><code>{item.range}</code></td><td>{item.behavior}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <footer className={styles.systemFooter}>
              <div><Library aria-hidden="true" /><span>Reference baseline</span></div>
              <p>Atlassian · Geist · Vercel · Base UI</p>
              <div><Code2 aria-hidden="true" /><code>frontend/tokens.css</code></div>
            </footer>
          </section>
        </main>
      </div>
    </div>
  )
}
