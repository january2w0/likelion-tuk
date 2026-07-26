import type { ReactNode } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  Code2,
  FileText,
  FlaskConical,
  LayoutGrid,
  Library,
  Search,
  Sparkles,
  UsersRound,
} from "lucide-react"

import styles from "./design-system-v2.module.css"

const navigation = [
  ["principles", "방향"],
  ["foundations", "기초 체계"],
  ["components", "컴포넌트"],
  ["grammars", "페이지 문법"],
  ["motion", "모션"],
  ["governance", "운영"],
] as const

const colorRoles = [
  { token: "--sys-canvas", name: "Canvas", role: "브랜드·아카이브의 어두운 바닥", className: styles.swatchCanvas },
  { token: "--sys-sheet", name: "Sheet", role: "읽기·편집·목록의 밝은 작업면", className: styles.swatchSheet },
  { token: "--sys-action", name: "Action", role: "CTA, active, focus에만 사용", className: styles.swatchAction },
  { token: "--sys-action-soft", name: "Process", role: "진행·보조 정보·부분 강조", className: styles.swatchProcess },
  { token: "--sys-attention", name: "Attention", role: "모집처럼 단 하나의 긴급 행동", className: styles.swatchAttention },
] as const

const typeRoles = [
  { token: "Display", meta: "clamp(3.25rem, 8vw, 8.5rem) / 0.88", sample: "상상을 코드로." },
  { token: "Section", meta: "clamp(2.5rem, 5vw, 5.5rem) / 0.98", sample: "한 해의 흐름." },
  { token: "Title", meta: "clamp(1.5rem, 3vw, 2.75rem) / 1.08", sample: "만들면서 배우는 기록" },
  { token: "Body", meta: "0.9375–1.125rem / 1.7", sample: "설명은 짧게 쓰되 판단에 필요한 맥락은 생략하지 않습니다." },
  { token: "Meta", meta: "0.6875–0.75rem / 1.4", sample: "UPDATED 2026.07 · CORE" },
] as const

const motionRoles = [
  ["Fast", "160ms", "hover, press, focus"],
  ["State", "260ms", "tab, filter, compact reveal"],
  ["Layout", "420ms", "panel, route-adjacent layout"],
  ["Scene", "760ms", "hero와 한 번뿐인 signature moment"],
] as const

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

function RuleItem({ children }: { children: ReactNode }) {
  return (
    <li>
      <Check aria-hidden="true" />
      <span>{children}</span>
    </li>
  )
}

export default function DesignSystemPage() {
  return (
    <main className={styles.page}>
      <a href="#system-content" className={styles.skipLink}>
        디자인 시스템 본문으로 이동
      </a>

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroStatus}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>LIKELION TUK SYSTEM · V2.0</span>
            <time dateTime="2026-07-25">2026.07</time>
          </div>

          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>Core visual language</p>
              <h1>
                <span>하나의 기준,</span>
                <span>세 가지 화면 문법.</span>
              </h1>
            </div>
            <div className={styles.heroSummary}>
              <p>
                메인·문서·위키는 완성본이 아니라 현재의 증거입니다. 반복되는 좋은 선택은
                Core로 승격하고, 페이지에만 필요한 표현은 문법으로 분리하며, 검증되지 않은
                연출은 Lab에 남깁니다.
              </p>
              <div className={styles.heroActions}>
                <a href="#principles" className={styles.primaryLink}>
                  기준 살펴보기 <ArrowRight aria-hidden="true" />
                </a>
                <Link href="/design-system/lab" className={styles.secondaryLink}>
                  <FlaskConical aria-hidden="true" /> Lab 보기
                </Link>
              </div>
            </div>
          </div>

          <dl className={styles.sourceStrip}>
            <div>
              <dt>HOME</dt>
              <dd>브랜드 인상과 장면</dd>
            </div>
            <div>
              <dt>DOCS</dt>
              <dd>읽기와 학습 흐름</dd>
            </div>
            <div>
              <dt>WIKI</dt>
              <dd>탐색과 데이터 밀도</dd>
            </div>
            <div>
              <dt>REFERENCE</dt>
              <dd>Geist · Atlassian · Linear</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className={styles.systemShell}>
        <aside className={styles.rail} aria-label="디자인 시스템 목차">
          <div className={styles.railInner}>
            <p>FIELD MANUAL / 2026</p>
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
              <span>Token authority</span>
              <code>frontend/tokens.css</code>
              <p>페이지 전용 값은 공용 토큰으로 승격되기 전까지 지역 변수로 유지합니다.</p>
            </div>
          </div>
        </aside>

        <div id="system-content" className={styles.content}>
          <section id="principles" className={styles.section}>
            <SectionHeader
              index="01"
              eyebrow="Direction"
              title="구조는 차분하게, 증거는 선명하게."
              description="공통 기반은 Vercel·Resend·Linear처럼 절제하고, 강한 그래픽은 Antigravity처럼 목적이 분명한 한 장면에만 씁니다."
            />

            <div className={styles.principleLead}>
              <p>
                <strong>Technical editorial</strong>은 장식 스타일이 아니라 정보의 순서를 다루는 방식입니다.
                큰 문장으로 방향을 말하고, 얇은 규칙선으로 구조를 드러내며, 실제 사람·프로젝트·문서를
                시각적 증거로 둡니다.
              </p>
              <div className={styles.formula} aria-label="디자인 시스템 핵심 공식">
                <span>quiet frame</span>
                <span aria-hidden="true">+</span>
                <span>real evidence</span>
                <span aria-hidden="true">+</span>
                <span>one signal</span>
              </div>
            </div>

            <div className={styles.principleGrid}>
              <article>
                <span>01 / Structure</span>
                <h3>구조가 먼저 보입니다.</h3>
                <p>그리드, 읽기 폭, 규칙선, 간격으로 위계를 만듭니다. 그림자와 장식은 구조를 대신하지 않습니다.</p>
              </article>
              <article>
                <span>02 / Evidence</span>
                <h3>실제 내용이 화면을 만듭니다.</h3>
                <p>프로젝트 이미지, 사람, 문서, 상태가 중심입니다. 의미 없는 mockup과 숫자로 빈칸을 채우지 않습니다.</p>
              </article>
              <article>
                <span>03 / Signal</span>
                <h3>강조는 한 번만 사용합니다.</h3>
                <p>Action Sky는 행동에, Signal Yellow는 가장 중요한 모집 행동에만 씁니다. 한 화면의 주인공은 하나입니다.</p>
              </article>
              <article>
                <span>04 / Motion</span>
                <h3>움직임은 상태를 설명합니다.</h3>
                <p>진입, 선택, 진행, 공간 전환을 보여줍니다. 반복되는 장식 모션은 Core가 아니라 Lab입니다.</p>
              </article>
            </div>

            <div className={styles.boundaryGrid}>
              <div>
                <span className={styles.boundaryLabel}>ALWAYS</span>
                <ul>
                  <RuleItem>의미에 맞는 HTML과 보이는 focus 상태</RuleItem>
                  <RuleItem>실제 콘텐츠 기준의 빈·로딩·오류 상태</RuleItem>
                  <RuleItem>모바일에서 읽기 순서와 조작 가능성 유지</RuleItem>
                </ul>
              </div>
              <div>
                <span className={styles.boundaryLabel}>AVOID</span>
                <ul className={styles.avoidList}>
                  <li>gradient headline 반복</li>
                  <li>pill badge와 glass card 남발</li>
                  <li>근거 없는 3D·orb·dashboard 숫자</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="foundations" className={styles.section}>
            <SectionHeader
              index="02"
              eyebrow="Foundations"
              title="두 개의 표면, 하나의 정체성."
              description="다크와 라이트는 테마 토글이 아니라 콘텐츠 모드입니다. Canvas는 장면과 아카이브에, Sheet는 읽기와 편집에 사용합니다."
            />

            <div className={styles.surfacePair}>
              <article className={styles.canvasSurface}>
                <div className={styles.surfaceMeta}>
                  <span>CANVAS / DARK</span>
                  <code>--sys-canvas</code>
                </div>
                <div className={styles.canvasType}>
                  <strong>상상을<br />코드로.</strong>
                  <p>브랜드 장면 · 프로젝트 · 미디어 아카이브</p>
                </div>
              </article>
              <article className={styles.sheetSurface}>
                <div className={styles.surfaceMeta}>
                  <span>SHEET / LIGHT</span>
                  <code>--sys-sheet</code>
                </div>
                <div className={styles.sheetType}>
                  <strong>읽고, 찾고,<br />다음 행동으로.</strong>
                  <p>문서 · 위키 · 일정 · 운영 도구</p>
                </div>
              </article>
            </div>

            <div className={styles.foundationBlock}>
              <div className={styles.blockHeading}>
                <span>COLOR / SEMANTIC ROLES</span>
                <p>색 이름이 아니라 역할로 호출합니다. 새로운 색 계열은 상태 의미가 있을 때만 추가합니다.</p>
              </div>
              <div className={styles.colorGrid}>
                {colorRoles.map((color) => (
                  <article key={color.token}>
                    <div className={`${styles.colorSwatch} ${color.className}`} />
                    <div>
                      <span>{color.name}</span>
                      <code>{color.token}</code>
                      <p>{color.role}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.foundationBlock}>
              <div className={styles.blockHeading}>
                <span>TYPE / KOREAN FIRST</span>
                <p>Pretendard를 본문과 제목의 기준으로 사용합니다. Geist Mono는 코드·경로·날짜·토큰에만 제한합니다.</p>
              </div>
              <div className={styles.typeScale}>
                {typeRoles.map((type) => (
                  <article key={type.token} data-type={type.token.toLowerCase()}>
                    <div>
                      <span>{type.token}</span>
                      <code>{type.meta}</code>
                    </div>
                    <p>{type.sample}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.layoutPair}>
              <div className={styles.gridSpecimen}>
                <div className={styles.blockHeading}>
                  <span>LAYOUT / 12 COLUMNS</span>
                  <p>같은 외곽선을 공유하되 페이지 성격에 따라 열을 다르게 점유합니다.</p>
                </div>
                <div className={styles.gridDiagram} aria-label="12열 레이아웃 그리드">
                  {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
                  <strong>CONTENT</strong>
                </div>
              </div>
              <dl className={styles.metricList}>
                <div><dt>Container</dt><dd>max 100rem</dd></div>
                <div><dt>Gutter</dt><dd>20–72px</dd></div>
                <div><dt>Reading</dt><dd>max 46rem</dd></div>
                <div><dt>Section</dt><dd>96–160px</dd></div>
                <div><dt>Rule</dt><dd>1px / 2px</dd></div>
                <div><dt>Radius</dt><dd>6px / 12px</dd></div>
              </dl>
            </div>
          </section>

          <section id="components" className={styles.section}>
            <SectionHeader
              index="03"
              eyebrow="Components"
              title="표면보다 상태를 먼저 설계합니다."
              description="컴포넌트는 모양 모음이 아니라 반복 가능한 행동 계약입니다. default·hover·focus·disabled·loading·error를 같은 구조 안에서 검수합니다."
            />

            <div className={styles.componentStage}>
              <div className={styles.componentPreview}>
                <div className={styles.previewToolbar}>
                  <span>CORE CONTROLS</span>
                  <span>LIGHT SURFACE</span>
                </div>
                <div className={styles.controlRow}>
                  <button type="button" className={styles.buttonPrimary}>14기 지원하기 <ArrowRight aria-hidden="true" /></button>
                  <button type="button" className={styles.buttonSecondary}>문서 보기</button>
                  <button type="button" className={styles.buttonGhost}>초기화</button>
                </div>
                <label className={styles.fieldPreview}>
                  <Search aria-hidden="true" />
                  <span className={styles.visuallyHidden}>검색 예시</span>
                  <input readOnly value="구성원과 문서 검색" aria-label="검색 예시" />
                  <kbd>⌘ K</kbd>
                </label>
                <div className={styles.tabPreview}>
                  <button type="button" aria-pressed="true">전체</button>
                  <button type="button" aria-pressed="false">12기</button>
                  <button type="button" aria-pressed="false">11기</button>
                </div>
                <article className={styles.recordPreview}>
                  <div>
                    <span className={styles.recordIndex}>MAR—JUN</span>
                    <span>학습</span>
                    <strong>1학기 스터디</strong>
                  </div>
                  <span className={styles.recordState}>ONGOING</span>
                </article>
              </div>

              <div className={styles.componentRules}>
                <div>
                  <span>Control contract</span>
                  <ul>
                    <RuleItem>버튼 높이 36 / 44 / 52px 세 단계</RuleItem>
                    <RuleItem>텍스트와 아이콘 사이 8px</RuleItem>
                    <RuleItem>focus는 색뿐 아니라 2px outline으로 표현</RuleItem>
                    <RuleItem>아이콘 단독 버튼에는 aria-label 필수</RuleItem>
                  </ul>
                </div>
                <div>
                  <span>Surface contract</span>
                  <ul>
                    <RuleItem>카드는 하나의 명확한 정보 단위를 가질 것</RuleItem>
                    <RuleItem>반복 목록은 shadow 대신 rule로 구분</RuleItem>
                    <RuleItem>hover가 레이아웃을 밀지 않을 것</RuleItem>
                    <RuleItem>미디어는 실제 비율과 fallback을 함께 정의</RuleItem>
                  </ul>
                </div>
              </div>
            </div>

            <div className={styles.stateTableWrap}>
              <table className={styles.stateTable}>
                <caption>Core interaction state matrix</caption>
                <thead><tr><th>상태</th><th>구조</th><th>색</th><th>모션</th><th>접근성</th></tr></thead>
                <tbody>
                  <tr><th>Hover</th><td>위계 유지</td><td>rule 또는 fill 1단계</td><td>160ms</td><td>필수 정보 금지</td></tr>
                  <tr><th>Focus</th><td>2px 외곽선</td><td>Action Sky</td><td>즉시</td><td>:focus-visible</td></tr>
                  <tr><th>Loading</th><td>원래 크기 보존</td><td>muted</td><td>반복 최소화</td><td>aria-busy</td></tr>
                  <tr><th>Error</th><td>원인 옆에 표시</td><td>semantic red</td><td>없음</td><td>해결 행동 제공</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="grammars" className={styles.section}>
            <SectionHeader
              index="04"
              eyebrow="Page grammars"
              title="같은 재료, 다른 읽기 순서."
              description="모든 페이지를 같은 카드 레이아웃으로 만들지 않습니다. 정체성, 학습, 탐색이라는 목적에 따라 밀도와 위계를 바꿉니다."
            />

            <div className={styles.grammarList}>
              <article className={styles.grammarCard}>
                <div className={`${styles.grammarVisual} ${styles.homeGrammar}`}>
                  <div className={styles.miniNav}><span>LIKELION TUK</span><span>PROJECTS · DOCS · WIKI</span></div>
                  <div className={styles.miniHero}><strong>상상을</strong><span>코드로 바꾸는</span><strong>사람들.</strong></div>
                  <div className={styles.miniEvidence}><span>PROJECT / 01</span><span>실제 결과물이 다음 장면을 만듭니다.</span></div>
                </div>
                <div className={styles.grammarCopy}>
                  <span className={styles.grammarIcon}><Sparkles aria-hidden="true" /></span>
                  <div><p>HOME / BRAND SCENE</p><h3>첫인상 → 증거 → 다음 행동</h3></div>
                  <dl><div><dt>밀도</dt><dd>낮음 → 중간</dd></div><div><dt>강조</dt><dd>한 viewport에 하나</dd></div><div><dt>모션</dt><dd>signature scene만</dd></div></dl>
                </div>
              </article>

              <article className={styles.grammarCard}>
                <div className={`${styles.grammarVisual} ${styles.docsGrammar}`}>
                  <div className={styles.miniDocsRail}><span>검색</span><i /><i /><i /><i /></div>
                  <div className={styles.miniArticle}><span>문서 / 시작하기</span><strong>만들면서 배우는<br />필드 가이드.</strong><p>짧은 문단과 코드, 다음 행동을 연결합니다.</p><i /><i /><i /></div>
                  <div className={styles.miniToc}><span>ON THIS PAGE</span><i /><i /><i /></div>
                </div>
                <div className={styles.grammarCopy}>
                  <span className={styles.grammarIcon}><FileText aria-hidden="true" /></span>
                  <div><p>DOCS / READING SYSTEM</p><h3>탐색 → 이해 → 실행</h3></div>
                  <dl><div><dt>밀도</dt><dd>중간</dd></div><div><dt>읽기 폭</dt><dd>46rem 이하</dd></div><div><dt>모션</dt><dd>탐색 상태만</dd></div></dl>
                </div>
              </article>

              <article className={styles.grammarCard}>
                <div className={`${styles.grammarVisual} ${styles.wikiGrammar}`}>
                  <div className={styles.miniWikiRail}><strong>사람 위키</strong><span>검색</span><span>기수</span><span>파트</span></div>
                  <div className={styles.miniDirectory}>{Array.from({ length: 8 }, (_, index) => <span key={index}>{String.fromCharCode(65 + index)}</span>)}</div>
                </div>
                <div className={styles.grammarCopy}>
                  <span className={styles.grammarIcon}><UsersRound aria-hidden="true" /></span>
                  <div><p>WIKI / DIRECTORY</p><h3>필터 → 비교 → 상세</h3></div>
                  <dl><div><dt>밀도</dt><dd>높음</dd></div><div><dt>주인공</dt><dd>사람과 메타데이터</dd></div><div><dt>모션</dt><dd>필터 결과만</dd></div></dl>
                </div>
              </article>
            </div>
          </section>

          <section id="motion" className={styles.section}>
            <SectionHeader
              index="05"
              eyebrow="Motion"
              title="속도보다 관계를 보여줍니다."
              description="동일한 물리 모델을 공유하고, 진입은 부드럽게 감속하며 퇴장은 더 짧게 끝냅니다. 스크롤을 막는 연출은 핵심 서사가 있을 때만 허용합니다."
            />

            <div className={styles.motionGrid}>
              <div className={styles.motionTimeline}>
                {motionRoles.map(([name, duration, use]) => (
                  <div key={name}>
                    <div><span>{name}</span><code>{duration}</code></div>
                    <span className={styles.motionBar} />
                    <p>{use}</p>
                  </div>
                ))}
              </div>
              <div className={styles.motionRules}>
                <span>MOTION CONTRACT</span>
                <ol>
                  <li><strong>State first.</strong><p>사용자가 무엇이 바뀌었는지 이해할 수 있어야 합니다.</p></li>
                  <li><strong>No bounce by default.</strong><p>위치 복귀와 layout transition에는 overshoot를 쓰지 않습니다.</p></li>
                  <li><strong>Reduced motion.</strong><p>선호 설정에서는 이동을 제거하고 opacity 변화만 남깁니다.</p></li>
                  <li><strong>One scene.</strong><p>한 viewport에서 둘 이상의 autoplay 모션을 경쟁시키지 않습니다.</p></li>
                </ol>
              </div>
            </div>
          </section>

          <section id="governance" className={styles.section}>
            <SectionHeader
              index="06"
              eyebrow="Governance"
              title="Core는 반복 근거가 있을 때만 늘어납니다."
              description="현재 페이지의 우연한 선택을 즉시 표준으로 만들지 않습니다. 재사용성, 접근성, 반응형, 실제 콘텐츠 검증을 통과한 규칙만 Core가 됩니다."
            />

            <div className={styles.levelGrid}>
              <article><span>01</span><strong>CORE</strong><p>두 개 이상 실제 화면에서 반복되고 상태·접근성·모바일 기준이 정의된 규칙.</p></article>
              <article><span>02</span><strong>CANDIDATE</strong><p>한 화면에서 효과가 확인됐지만 다른 문맥과 edge case 검증이 필요한 패턴.</p></article>
              <article><span>03</span><strong>LAB</strong><p>히어로, WebGL, 새로운 모션처럼 실험 목적이 강하고 fallback이 아직 없는 표현.</p></article>
            </div>

            <div className={styles.governanceGrid}>
              <div className={styles.releaseChecklist}>
                <span>RELEASE CHECK / 07</span>
                <ol>
                  <li><Check aria-hidden="true" />실제 콘텐츠로 검수했는가</li>
                  <li><Check aria-hidden="true" />320px부터 wide 화면까지 읽히는가</li>
                  <li><Check aria-hidden="true" />키보드와 focus 흐름이 완전한가</li>
                  <li><Check aria-hidden="true" />loading·empty·error 상태가 있는가</li>
                  <li><Check aria-hidden="true" />다크·라이트 역할이 혼동되지 않는가</li>
                  <li><Check aria-hidden="true" />모션 없이도 의미가 전달되는가</li>
                  <li><Check aria-hidden="true" />새 토큰이 기존 역할과 중복되지 않는가</li>
                </ol>
              </div>
              <div className={styles.migrationPanel}>
                <span>MIGRATION / NOW</span>
                <h3>기존 값은 점진적으로 semantic alias로 이동합니다.</h3>
                <div><code>--color-paper</code><ArrowRight aria-hidden="true" /><code>--sys-canvas</code></div>
                <div><code>--color-sheet</code><ArrowRight aria-hidden="true" /><code>--sys-sheet</code></div>
                <div><code>--color-accent</code><ArrowRight aria-hidden="true" /><code>--sys-action</code></div>
                <p>기존 Home·Docs·Wiki를 한 번에 재작성하지 않습니다. 새 작업부터 공개 계약을 사용하고, 수정하는 범위 안에서만 이전합니다.</p>
              </div>
            </div>

            <footer className={styles.systemFooter}>
              <div><Library aria-hidden="true" /><span>Visual baseline</span></div>
              <p>Atlassian Design System · Vercel Geist · Resend · Linear</p>
              <div><Code2 aria-hidden="true" /><code>frontend/tokens.css</code></div>
              <LayoutGrid aria-hidden="true" />
            </footer>
          </section>
        </div>
      </div>
    </main>
  )
}