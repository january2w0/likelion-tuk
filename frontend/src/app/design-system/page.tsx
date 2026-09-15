import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from "@/components/ui/table"
import type { Metadata } from "next"
import type { CSSProperties } from "react"
import { LayoutGrid } from "lucide-react"

import { CorePrimitiveStandards } from "./_client-specimens/core-primitive-standards"
import { MotionReference } from "./_client-specimens/motion-reference"
import { DesignSystemParticles } from "./_components/design-system-particles"
import { DesignSystemRail } from "./_components/design-system-rail"
import {
  breakpointStandards,
  colorPaletteStandards,
  surfaceColorStandards,
  depthStandards,
  iconStandards,
  interactionStandards,
  layoutStandards,
  radiusStandards,
  spacingStandards,
  typeStandards,
} from "./_data/core-system"
import { designSystemNavigation } from "./_data/navigation"
import { DocsCodeBlockComponentSpecimen } from "./_specimens/docs-code-block-component-specimen"
import "./design-system.css"
import styles from "./design-system.module.css"

export const metadata: Metadata = {
  title: "디자인 시스템 | LIKELION TUK",
  description: "메인·문서·위키에 공통으로 적용하는 LIKELION TUK의 토큰, 컴포넌트, 페이지 문법",
  robots: { index: false, follow: true },
}

const behaviorRequirements = [
  ["Semantics", "행동은 button, 이동은 Link, 데이터 비교는 table을 사용합니다."],
  ["Focus", "단일 컨트롤은 2px outline과 2px offset, 복합 필드는 3px group ring을 가집니다."],
  ["Forms", "label·name·autocomplete를 제공하고 오류는 해당 field 바로 뒤에 둡니다."],
  ["Async", "변경 결과는 aria-live, 진행 중 control은 aria-busy로 전달합니다."],
  ["Content", "빈 값, 긴 이름, 좁은 폭에서도 정보와 다음 행동을 잃지 않습니다."],
  ["Motion", "reduced motion에서 이동을 제거하고 같은 정보 구조를 유지합니다."],
] as const

type ColorContractValue = (typeof surfaceColorStandards)[number]["sheet" | "workbench"]
type ColorPaletteFamilyValue = (typeof colorPaletteStandards)[number]

function ColorPaletteFamily({ palette }: { palette: ColorPaletteFamilyValue }) {
  return (
    <section className={styles.paletteFamily}>
      <header className={styles.paletteFamilyHeader}>
        <div>
          <h4>{palette.family}</h4>
          <p>{palette.description}</p>
        </div>
      </header>
      <div className={styles.paletteSwatches}>
        {palette.colors.map((color) => (
          <article key={color.token} className={styles.paletteItem}>
            <div
              className={styles.paletteColor}
              style={{ "--palette-color": `var(${color.token})` } as CSSProperties}
              role="img"
              aria-label={`${color.name} 색상 견본`}
            />
            <div className={styles.paletteItemMeta}>
              <strong>{color.name}</strong>
              <code>{color.token}</code>
              <small>{color.value}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ColorRoleMode({ mode, item }: { mode: "SHEET" | "WORKBENCH"; item: ColorContractValue }) {
  const surface = mode === "SHEET" ? "sheet" : "workbench"
  const previewStyle = {
    "--contract-color": `var(${item.token})`,
    "--contract-surface": "var(--background)",
    "--contract-foreground": item.kind === "action"
      ? "var(--primary-foreground)"
      : "var(--foreground)",
  } as CSSProperties

  return (
    <div className={styles.colorRoleMode} style={previewStyle} data-surface={surface}>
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

        <div id="system-content" className={styles.content} tabIndex={-1}>
          <header className={styles.hero}>
            <DesignSystemParticles />
            <div className={styles.heroInner}>
              <div className={styles.heroGrid}>
                <div className={styles.heroCopy}>
                  <h1><span>Design System</span></h1>
                  <p className={styles.heroLead}>
                    홈, 문서, 위키와 프로젝트가 같은 언어로 보이고 작동하도록 토큰과 컴포넌트, 행동 규칙을 하나의 계약으로 관리합니다.
                  </p>
                </div>
              </div>
              <section className={styles.systemManifest} aria-label="디자인 시스템 운영 기준">
                <div className={styles.manifestDetails}>
                  <div className={styles.manifestSurface}>
                    <span>Surface system</span>
                    <div className={styles.surfaceScale} role="img" aria-label="Stage, Workbench, Sheet, Sheet Bright 표면 스케일">
                      <div><i data-surface="stage" /><small>Stage</small></div>
                      <div><i data-surface="workbench" /><small>Workbench</small></div>
                      <div><i data-surface="sheet" /><small>Sheet</small></div>
                      <div><i data-surface="sheet-bright" /><small>Sheet Bright</small></div>
                    </div>
                  </div>
                  <div className={styles.manifestBuild}>
                    <span>Implementation</span>
                    <div><code>--sys-*</code><code>shadcn/ui</code><code>Base UI</code></div>
                  </div>
                  <div className={styles.manifestReference}>
                    <span>Reference logic</span>
                    <ul>
                      <li><strong>Atlassian</strong><small>roles</small></li>
                      <li><strong>Geist</strong><small>density</small></li>
                      <li><strong>shadcn/ui</strong><small>tokens</small></li>
                    </ul>
                  </div>
                </div>
              </section>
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
              <ExhibitHeading title="Color palette" />

              <div className={styles.paletteFamilies}>
                {colorPaletteStandards.map((palette) => (
                  <ColorPaletteFamily key={palette.family} palette={palette} />
                ))}
              </div>

              <div className={styles.colorRolesSection}>
                <ExhibitHeading title="Semantic color roles" />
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
                <article data-surface="workbench">
                  <h4>Spacing scale</h4>
                  <Table containerProps={{ role: "region", tabIndex: 0, "aria-label": "간격 토큰 표 가로 스크롤 영역" }} className={styles.compactTokenTable}>
                    <TableCaption className={styles.visuallyHidden}>Spacing tokens</TableCaption>
                    <TableHeader><TableRow><TableHead scope="col">Token</TableHead><TableHead scope="col">Value</TableHead><TableHead scope="col">Preview</TableHead><TableHead scope="col">Use</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {spacingStandards.map((item) => (
                        <TableRow key={item.token}>
                          <TableHead scope="row"><code>{item.token}</code></TableHead>
                          <TableCell><code className={styles.referenceValue}>{item.value}</code></TableCell>
                          <TableCell><span className={styles.spacingPreview} style={{ width: `var(${item.token})` }} /></TableCell>
                          <TableCell>{item.use}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </article>
              </div>
            </div>

            <div id="layout-standard" className={styles.foundationExhibit}>
              <ExhibitHeading title="Layout / Shared frame" />
              <div className={styles.layoutReference}>
                <div className={styles.layoutFrame} role="img" aria-label="브라우저 화면 안에 좌우 여백을 둔 최대 1600px 공통 콘텐츠 영역과 최대 736px 긴 본문 영역을 배치한 예시">
                  <div className={styles.layoutBrowserBar}>
                    <span>브라우저 화면</span>
                    <code>viewport</code>
                  </div>
                  <div className={styles.layoutCanvas}>
                    <div className={styles.layoutContainer}>
                      <div className={styles.layoutContainerHeader}>
                        <span>공통 콘텐츠 영역</span>
                        <strong>최대 1600px</strong>
                      </div>
                      <div className={styles.layoutContainerBody}>
                        <span className={styles.layoutGutter}>여백<strong>20–72px</strong></span>
                        <div className={styles.layoutReadingColumn}>
                          <span>긴 본문 영역</span>
                          <strong>최대 736px</strong>
                          <div className={styles.layoutTextLines} aria-hidden="true"><i /><i /><i /></div>
                        </div>
                        <span className={styles.layoutGutter}>여백<strong>20–72px</strong></span>
                      </div>
                    </div>
                  </div>
                </div>
                <Table containerProps={{ role: "region", tabIndex: 0, "aria-label": "공통 레이아웃 토큰 표 가로 스크롤 영역" }} className={styles.definitionTable}>
                  <TableCaption className={styles.visuallyHidden}>Shared layout tokens</TableCaption>
                  <TableHeader>
                    <TableRow><TableHead scope="col">Token</TableHead><TableHead scope="col">Value</TableHead><TableHead scope="col">Use</TableHead></TableRow>
                  </TableHeader>
                  <TableBody>
                    {layoutStandards.map((item) => (
                      <TableRow key={item.token}>
                        <TableHead scope="row"><code>{item.token}</code></TableHead>
                        <TableCell><code className={styles.referenceValue}>{item.value}</code></TableCell>
                        <TableCell>{item.use}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            <div id="shape-standard" className={styles.foundationExhibit}>
              <ExhibitHeading title="Shape / Rule before shadow" />
              <div className={`${styles.tokenReferenceGrid} ${styles.shapeReferenceGrid}`}>
                <article data-surface="workbench">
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
                <article data-surface="workbench">
                  <h4>Rule & depth</h4>
                  <Table containerProps={{ role: "region", tabIndex: 0, "aria-label": "선과 깊이 토큰 표 가로 스크롤 영역" }} className={`${styles.compactTokenTable} ${styles.depthTokenTable}`}>
                    <TableCaption className={styles.visuallyHidden}>Rule and depth tokens</TableCaption>
                    <TableHeader><TableRow><TableHead scope="col">Token</TableHead><TableHead scope="col">Preview</TableHead><TableHead scope="col">Value</TableHead><TableHead scope="col">Use</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {depthStandards.map((item) => (
                        <TableRow key={item.token}>
                          <TableHead scope="row"><code>{item.token}</code></TableHead>
                          <TableCell>
                            <span
                              className={styles.depthPreview}
                              data-kind={item.kind}
                              style={{ "--depth-value": `var(${item.token})` } as CSSProperties}
                              aria-hidden="true"
                            />
                          </TableCell>
                          <TableCell><code className={`${styles.referenceValue} ${styles.depthValue}`}>{item.value}</code></TableCell>
                          <TableCell>{item.use}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </article>
                <article data-surface="workbench">
                  <h4>Icon</h4>
                  <Table className={styles.compactTokenTable} containerProps={{ role: "region", tabIndex: 0, "aria-label": "아이콘 규격 표 가로 스크롤 영역" }}>
                    <TableCaption className={styles.visuallyHidden}>Icon sizes</TableCaption>
                    <TableHeader><TableRow><TableHead scope="col">Token</TableHead><TableHead scope="col">Preview</TableHead><TableHead scope="col">Value</TableHead><TableHead scope="col">Use</TableHead></TableRow></TableHeader>
                    <TableBody>{iconStandards.map((item) => (
                      <TableRow key={item.token}>
                        <TableHead scope="row"><code>{item.token}</code></TableHead>
                        <TableCell><LayoutGrid aria-hidden="true" style={{ width: `var(${item.token})`, height: `var(${item.token})` }} /></TableCell>
                        <TableCell><code className={styles.referenceValue}>{item.value}</code></TableCell><TableCell>{item.use}</TableCell>
                      </TableRow>
                    ))}</TableBody>
                  </Table>
                </article>
              </div>
            </div>
          </section>

          <section id="components" className={styles.section}>
            <SectionHeader
              title="Components"
              description="프로젝트와 위키에서 사용하는 대표 UI와 상태를 확인합니다. 전체 구현은 components/ui에 있으며, 세부 예제가 없는 컴포넌트도 기존 사용처와 함께 확인합니다."
            />

            <CorePrimitiveStandards />

            <div className={`ds-scope ${styles.componentShowcaseScope} ${styles.standaloneComponentShowcase}`}>
              <DocsCodeBlockComponentSpecimen />
            </div>
          </section>

          <section id="behavior" className={styles.section}>
            <SectionHeader
              title="Behavior"
              description="상호작용, 접근성, 모션과 반응형 동작의 공통 규칙입니다."
            />

            <article id="interaction-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading title="Interaction / Core states" />
              <div
                className={styles.stateTableWrap} data-surface="workbench"
              >
                <Table containerProps={{ role: "region", tabIndex: 0, "aria-label": "핵심 상호작용 상태 표 가로 스크롤 영역" }} className={styles.stateTable}>
                  <TableCaption className={styles.visuallyHidden}>Core interaction states</TableCaption>
                  <TableHeader><TableRow><TableHead scope="col">State</TableHead><TableHead scope="col">Visual</TableHead><TableHead scope="col">Timing</TableHead><TableHead scope="col">Accessibility</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {interactionStandards.map((item) => (
                      <TableRow key={item.state}><TableHead scope="row">{item.state}</TableHead><TableCell>{item.visual}</TableCell><TableCell>{item.timing}</TableCell><TableCell>{item.access}</TableCell></TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </article>

            <article id="access-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading title="Access / Required behavior" />
              <div
                className={styles.definitionTableWrap} data-surface="workbench"
              >
                <Table containerProps={{ role: "region", tabIndex: 0, "aria-label": "필수 접근성 동작 표 가로 스크롤 영역" }} className={styles.definitionTable}>
                  <TableCaption className={styles.visuallyHidden}>Required interface behavior</TableCaption>
                  <TableHeader><TableRow><TableHead scope="col">Area</TableHead><TableHead scope="col">Requirement</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {behaviorRequirements.map(([area, requirement]) => (
                      <TableRow key={area}><TableHead scope="row">{area}</TableHead><TableCell>{requirement}</TableCell></TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </article>

            <article id="motion-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading title="Motion / Role before duration" />
              <MotionReference />
            </article>

            <article id="responsive-standard" className={styles.behaviorExhibit}>
              <ExhibitHeading title="Responsive / Information order" />
              <div
                className={styles.definitionTableWrap} data-surface="workbench"
              >
                <Table containerProps={{ role: "region", tabIndex: 0, "aria-label": "반응형 동작 표 가로 스크롤 영역" }} className={styles.definitionTable}>
                  <TableCaption className={styles.visuallyHidden}>Responsive behavior</TableCaption>
                  <TableHeader><TableRow><TableHead scope="col">Range</TableHead><TableHead scope="col">Width</TableHead><TableHead scope="col">Required behavior</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {breakpointStandards.map((item) => (
                      <TableRow key={item.name}><TableHead scope="row">{item.name}</TableHead><TableCell><code className={styles.referenceValue}>{item.range}</code></TableCell><TableCell>{item.behavior}</TableCell></TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </article>

          </section>
        </div>
      </div>
    </div>
  )
}
