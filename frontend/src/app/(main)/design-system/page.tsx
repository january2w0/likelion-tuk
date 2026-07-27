import Link from "next/link"
import type { CSSProperties } from "react"
import {
  ArrowRight,
  Code2,
  FlaskConical,
  LayoutGrid,
  Library,
} from "lucide-react"

import { CorePrimitiveStandards } from "./_client-specimens/core-primitive-standards"
import {
  breakpointStandards,
  colorStandards,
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
  ["foundations", "기초 체계"],
  ["components", "컴포넌트"],
  ["behavior", "상태와 반응"],
] as const

const behaviorRequirements = [
  ["Semantics", "행동은 button, 이동은 Link, 데이터 비교는 table을 사용합니다."],
  ["Focus", "모든 조작 요소는 2px focus-visible outline과 2px offset을 가집니다."],
  ["Forms", "label·name·autocomplete를 제공하고 오류는 해당 field 바로 뒤에 둡니다."],
  ["Async", "변경 결과는 aria-live, 진행 중 control은 aria-busy로 전달합니다."],
  ["Content", "빈 값, 긴 이름, 좁은 폭에서도 정보와 다음 행동을 잃지 않습니다."],
  ["Motion", "reduced motion에서 이동을 제거하고 같은 정보 구조를 유지합니다."],
] as const

const colorGroupOrder = ["Surface", "Text", "Boundary", "Action", "Status", "Focus"] as const

const colorGroupDescriptions = {
  Surface: "페이지 재질과 정보 밀도를 결정합니다.",
  Text: "배경과 함께 선택하는 전경색입니다.",
  Boundary: "shadow보다 먼저 쓰는 구조선입니다.",
  Action: "선택과 주요 행동에만 쓰는 cyan 계열입니다.",
  Status: "상태 의미를 서로 바꿔 쓰지 않습니다.",
  Focus: "키보드 위치를 즉시 확인하는 외곽선입니다.",
} as const

type ColorStandard = (typeof colorStandards)[number]
type ColorMode = "light" | "dark"

function getColorPreviewKind(color: ColorStandard) {
  if (color.token === "--sys-action-ink") return "action-ink"
  if (color.group === "Text") {
    return color.token.includes("inverse") ? "text-dark" : "text-light"
  }
  if (color.group === "Boundary") {
    return color.token.includes("inverse") ? "rule-dark" : "rule-light"
  }
  if (color.group === "Focus") return "focus"
  return "fill"
}

function ColorValuePreview({ color, mode }: { color: ColorStandard; mode: ColorMode }) {
  const value = color[mode]
  const action = colorStandards.find((item) => item.token === "--sys-action")?.[mode] ?? value
  const previewKind = getColorPreviewKind(color)
  const previewStyle = {
    "--color-value": value,
    "--color-action": action,
  } as CSSProperties

  return (
    <div className={styles.colorThemeSample}>
      <div className={styles.colorThemeMeta}>
        <span>{mode === "light" ? "LIGHT" : "DARK"}</span>
        <code>{value}</code>
      </div>
      <div className={styles.colorValuePreview} data-preview={previewKind} style={previewStyle}>
        {previewKind.startsWith("text") || previewKind === "action-ink" ? (
          <strong>Ag <span>한글</span></strong>
        ) : null}
        {previewKind.startsWith("rule") ? <span aria-hidden="true" /> : null}
        {previewKind === "focus" ? <span>FOCUS</span> : null}
      </div>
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
    <div className={styles.page}>
      <a href="#system-content" className={styles.skipLink}>
        디자인 시스템 본문으로 이동
      </a>

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroStatus}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>LIKELION TUK SYSTEM · CORE 05</span>
            <time dateTime="2026-07-27">2026.07</time>
          </div>

          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>Token & component reference</p>
              <h1>
                <span>값으로 정의하고,</span>
                <span>UI로 검증합니다.</span>
              </h1>
            </div>
            <div className={styles.heroSummary}>
              <p>
                이 페이지에는 실제 적용되는 토큰값, 공용 컴포넌트와 필수 상태만 둡니다.
                화면 평가와 승격 기록은 감사 문서에서 관리합니다.
              </p>
              <div className={styles.heroActions}>
                <a href="#foundations" className={styles.primaryLink}>
                  실제 값 보기 <ArrowRight aria-hidden="true" />
                </a>
                <Link href="/design-system/lab" className={styles.secondaryLink}>
                  <FlaskConical aria-hidden="true" /> Candidate & Lab
                </Link>
              </div>
            </div>
          </div>

          <dl className={styles.sourceStrip}>
            <div><dt>COLOR & TYPE</dt><dd>Semantic composite tokens</dd></div>
            <div><dt>SPACE & LAYOUT</dt><dd>2–144px · 12 columns</dd></div>
            <div><dt>COMPONENTS</dt><dd>8 live source specimens</dd></div>
            <div><dt>AUTHORITY</dt><dd>tokens.css · components/ui</dd></div>
          </dl>
        </div>
      </header>

      <div className={styles.systemShell}>
        <aside className={styles.rail} aria-label="디자인 시스템 목차">
          <div className={styles.railInner}>
            <p>REFERENCE / 2026</p>
            <nav>
              <ol>
                {navigation.map(([id, label], index) => (
                  <li key={id}>
                    <a href={`#${id}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={styles.authorityNote}>
              <span>Single source</span>
              <code translate="no">frontend/tokens.css</code>
              <p>문서의 값과 공용 UI가 같은 CSS variable을 사용합니다.</p>
            </div>
          </div>
        </aside>

        <div id="system-content" className={styles.content}>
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

            <div id="surface-standard" className={styles.surfaceTrio}>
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

            <div id="color-standard" className={styles.foundationBlock}>
              <div className={styles.blockHeading}>
                <h3>COLOR / SEMANTIC VALUES</h3>
                <p>색상은 보이는 이름이 아니라 적용 역할로 선택합니다. Light와 Dark 값이 다르면 둘 다 명시합니다.</p>
              </div>
              <div className={styles.colorAtlas}>
                {colorGroupOrder.map((group, groupIndex) => (
                  <section key={group} className={styles.colorGroup} aria-labelledby={`color-group-${group.toLowerCase()}`}>
                    <header className={styles.colorGroupHeader}>
                      <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                      <div>
                        <h4 id={`color-group-${group.toLowerCase()}`}>{group}</h4>
                        <p>{colorGroupDescriptions[group]}</p>
                      </div>
                    </header>
                    <div className={styles.colorTokenGrid}>
                      {colorStandards.filter((color) => color.group === group).map((color) => (
                        <article key={color.token} className={styles.colorTokenCard}>
                          <div className={styles.colorTokenHeading}>
                            <code>{color.token}</code>
                            <p>{color.use}</p>
                          </div>
                          <div className={styles.colorSamplePair}>
                            <ColorValuePreview color={color} mode="light" />
                            <ColorValuePreview color={color} mode="dark" />
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <div id="type-standard" className={styles.foundationBlock}>
              <div className={styles.blockHeading}>
                <h3>TYPE / COMPOSITE ROLES</h3>
                <p>한 역할의 크기·두께·줄간격·자간은 함께 사용합니다. 한국어 본문은 Pretendard, display와 영문은 Geist, 코드는 Geist Mono입니다.</p>
              </div>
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

            <div id="space-standard" className={styles.tokenStandardsSection}>
              <div className={styles.blockHeading}>
                <h3>SPACING / 4PX CORE</h3>
                <p>2px는 optical correction, 6px는 compact control 내부에만 허용합니다. 일반 layout은 4px 기반 scale을 사용합니다.</p>
              </div>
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

            <div id="layout-standard" className={styles.layoutPair}>
              <div className={styles.gridSpecimen}>
                <div className={styles.blockHeading}>
                  <h3>LAYOUT / SHARED FRAME</h3>
                  <p>100rem 외곽선과 12열을 공유하고, 읽기 본문은 46rem을 넘기지 않습니다.</p>
                </div>
                <div className={styles.gridDiagram} aria-label="12열 레이아웃 그리드">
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

            <div id="shape-standard" className={styles.tokenStandardsSection}>
              <div className={styles.blockHeading}>
                <h3>SHAPE / RULE BEFORE SHADOW</h3>
                <p>반복 콘텐츠는 선과 간격으로 구분하고, shadow는 실제로 겹치는 floating surface에만 사용합니다.</p>
              </div>
              <div className={styles.tokenReferenceGrid}>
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
                  <table className={styles.compactTokenTable}>
                    <thead><tr><th>Token</th><th>Value</th><th>Use</th></tr></thead>
                    <tbody>
                      {depthStandards.map((item) => (
                        <tr key={item.token}><th><code>{item.token}</code></th><td>{item.value}</td><td>{item.use}</td></tr>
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

            <div id="interaction-standard" className={styles.stateTableWrap}>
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

            <div id="access-standard" className={styles.definitionTableWrap}>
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

            <div id="motion-standard" className={styles.motionMatrix}>
              <div className={styles.blockHeading}>
                <h3>MOTION / ROLE BEFORE DURATION</h3>
                <p>상태 피드백과 Home의 signature scene을 같은 권한으로 취급하지 않습니다.</p>
              </div>
              <div>
                {motionStandards.map((item) => (
                  <article key={item.name}>
                    <span>{item.name}</span><code>{item.token}</code><strong>{item.duration}</strong>
                    <p>{item.use}</p><small>{item.level}</small>
                  </article>
                ))}
              </div>
            </div>

            <div id="responsive-standard" className={styles.definitionTableWrap}>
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

            <footer className={styles.systemFooter}>
              <div><Library aria-hidden="true" /><span>Reference baseline</span></div>
              <p>Atlassian · Geist · Vercel · Base UI</p>
              <div><Code2 aria-hidden="true" /><code>frontend/tokens.css</code></div>
            </footer>
          </section>
        </div>
      </div>
    </div>
  )
}
