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
import { designSystemNavigation } from "./_data/navigation"
import { AuthDialogComponentSpecimen } from "./_specimens/auth-dialog-component-specimen"
import {
  ActivityAccordionComponentSpecimen,
  AnnualTimelineComponentSpecimen,
  ProjectGalleryComponentSpecimen,
  StorySwitcherComponentSpecimen,
  TrackGridComponentSpecimen,
} from "./_specimens/component-unit-specimens"
import { DocsCodeBlockComponentSpecimen } from "./_specimens/docs-code-block-component-specimen"
import { HeroTitleComponentSpecimen } from "./_specimens/hero-title-component-specimen"
import styles from "./design-system-v2.module.css"

const behaviorRequirements = [
  ["Semantics", "행동은 button, 이동은 Link, 데이터 비교는 table을 사용합니다."],
  ["Focus", "모든 조작 요소는 2px focus-visible outline과 2px offset을 가집니다."],
  ["Forms", "label·name·autocomplete를 제공하고 오류는 해당 field 바로 뒤에 둡니다."],
  ["Async", "변경 결과는 aria-live, 진행 중 control은 aria-busy로 전달합니다."],
  ["Content", "빈 값, 긴 이름, 좁은 폭에서도 정보와 다음 행동을 잃지 않습니다."],
  ["Motion", "reduced motion에서 이동을 제거하고 같은 정보 구조를 유지합니다."],
] as const

type ColorContractValue = (typeof surfaceColorStandards)[number]["sheet" | "workbench"]

function ColorRoleMode({ mode, item }: { mode: "SHEET" | "WORKBENCH"; item: ColorContractValue }) {
  const previewStyle = {
    "--contract-color": item.preview,
    "--contract-surface": item.surface,
    "--contract-foreground": item.foreground,
  } as CSSProperties

  return (
    <div className={styles.colorRoleMode} style={previewStyle}>
      <div className={styles.colorRoleMeta}>
        <span>{mode}</span>
        <div>
          <code>{item.token}</code>
          <small>{item.value}</small>
        </div>
      </div>
      <div className={styles.colorRolePreview} data-kind={item.kind}>
        {item.kind === "text" ? <strong>Ag <span>한글</span></strong> : null}
        {item.kind === "border" ? <i aria-hidden="true" /> : null}
        {item.kind === "action" ? <strong>대표 행동</strong> : null}
        {item.kind === "subtle" ? <span>Selected</span> : null}
        {item.kind === "focus" ? <span>Focus</span> : null}
      </div>
    </div>
  )
}

function SectionHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <header className={styles.sectionHeader}>
      <div className={styles.sectionHeadingCopy}>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </header>
  )
}

function ExhibitHeading({
  title,
}: {
  title: string
}) {
  return (
    <header className={styles.exhibitHeading}>
      <div>
        <h3>{title}</h3>
      </div>
    </header>
  )
}

export default function DesignSystemPage() {
  return (
    <div className={styles.page} data-surface="stage">
      <a href="#system-content" className={styles.skipLink}>
        디자인 시스템 본문으로 이동
      </a>

      <div className={styles.systemShell}>
        <DesignSystemRail groups={designSystemNavigation} />

        <main id="system-content" className={styles.content}>
          <header className={styles.hero}>
            <div className={styles.heroInner}>
              <div className={styles.heroGrid}>
                <div>
                  <h1><span>Design System</span></h1>
                </div>
                <div className={styles.heroActions}>
                  <a href="#foundations" className={styles.primaryLink}>둘러보기</a>
                  <a href="#patterns" className={styles.secondaryLink}>
                    <FlaskConical aria-hidden="true" /> Patterns
                  </a>
                </div>
              </div>
            </div>
          </header>

          <section id="foundations" className={styles.section}>
            <SectionHeader
              title="Foundations"
              description="색상, 타이포그래피, 간격과 레이아웃의 공통 기준입니다."
            />

            <div id="surface-standard" className={styles.foundationExhibit}>
              <ExhibitHeading title="Surface / Three modes" />
              <div className={styles.surfaceTrio}>
                <article className={styles.stageSurface}>
                  <div className={styles.surfaceMeta}><span>STAGE</span><code>--sys-stage</code></div>
                  <div className={styles.stageType}>
                    <strong>상상을<br />코드로.</strong>
                  </div>
                </article>
                <article className={styles.workbenchSurface}>
                  <div className={styles.surfaceMeta}><span>WORKBENCH</span><code>--sys-workbench</code></div>
                  <div className={styles.workbenchType}>
                    <strong>찾고, 읽고,<br />실행합니다.</strong>
                  </div>
                </article>
                <article className={styles.sheetSurface}>
                  <div className={styles.surfaceMeta}><span>SHEET</span><code>--sys-sheet</code></div>
                  <div className={styles.sheetType}>
                    <strong>사람과 기록을<br />또렷하게.</strong>
                  </div>
                </article>
              </div>
            </div>

            <div id="color-standard" className={styles.foundationExhibit}>
              <ExhibitHeading title="Color / 역할이 먼저입니다" />

              <div className={styles.colorRoleGrid}>
                {surfaceColorStandards.map((row) => (
                  <article key={row.role} className={styles.colorRoleCard}>
                    <header className={styles.colorRoleHeader}>
                      <div>
                        <h4>{row.role}</h4>
                        <p>{row.use}</p>
                      </div>
                    </header>
                    <div className={styles.colorRoleModes}>
                      <ColorRoleMode mode="SHEET" item={row.sheet} />
                      <ColorRoleMode mode="WORKBENCH" item={row.workbench} />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div id="type-standard" className={styles.foundationExhibit}>
              <ExhibitHeading title="Type / Composite roles" />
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
              <ExhibitHeading title="Spacing / 4px core" />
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
              <ExhibitHeading title="Layout / Shared frame" />
              <div className={styles.layoutReference}>
                <div className={styles.layoutFrame}>
                  <div className={styles.layoutFrameHeader}>
                    <span>DESKTOP FRAME</span>
                    <code>100rem max</code>
                  </div>
                  <div className={styles.gridDiagram} role="img" aria-label="100rem 컨테이너 안의 12열 그리드와 46rem 읽기 영역">
                    <div className={styles.gridColumns} aria-hidden="true">
                      {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
                    </div>
                    <div className={styles.readingColumn}>
                      <span>READING COLUMN</span>
                      <strong>46rem</strong>
                    </div>
                  </div>
                  <div className={styles.layoutFrameFooter}>
                    <span>GUTTER · 20–72px</span>
                    <span>12 COLUMNS</span>
                  </div>
                </div>
                <dl className={styles.layoutMetricGrid}>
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
              <ExhibitHeading title="Shape / Rule before shadow" />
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
              title="Components"
              description="프로젝트와 위키에서 사용하는 핵심 UI와 상태를 확인합니다."
            />

            <CorePrimitiveStandards />
          </section>

          <section id="behavior" className={styles.section}>
            <SectionHeader
              title="Behavior"
              description="상호작용, 접근성, 모션과 반응형 동작의 공통 규칙입니다."
            />

            <article id="interaction-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading title="Interaction / Core states" />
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
              <ExhibitHeading title="Access / Required behavior" />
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
              <ExhibitHeading title="Motion / Role before duration" />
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
              <ExhibitHeading title="Responsive / Information order" />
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

          </section>

          <section id="patterns" className={styles.section}>
            <SectionHeader
              title="Patterns"
              description="실제 페이지에서 반복 사용하는 UI 조합과 화면 패턴입니다."
            />

            <div className={`ds-scope ${styles.patternSpecimenScope}`}>
              <div className="ds-content">
                <HeroTitleComponentSpecimen />
                <DocsCodeBlockComponentSpecimen />
                <AuthDialogComponentSpecimen />
                <StorySwitcherComponentSpecimen />
                <ActivityAccordionComponentSpecimen />
                <AnnualTimelineComponentSpecimen />
                <ProjectGalleryComponentSpecimen />
                <TrackGridComponentSpecimen />
              </div>
            </div>

            <footer className={styles.systemFooter}>
              <div><Library aria-hidden="true" /><span>Reference baseline</span></div>
              <p>Atlassian · Geist · shadcn/ui · Base UI</p>
              <div><Code2 aria-hidden="true" /><code>frontend/tokens.css</code></div>
            </footer>
          </section>
        </main>
      </div>
    </div>
  )
}
