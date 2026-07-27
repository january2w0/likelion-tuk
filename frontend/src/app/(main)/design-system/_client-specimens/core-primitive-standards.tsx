import Link from "next/link"
import type { CSSProperties } from "react"
import {
  ArrowRight,
  Check,
  ExternalLink,
  FilePlus2,
  Search,
  Trash2,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ExternalTextLink, TextLink } from "@/components/ui/text-link"

import { buttonSizeStandards, buttonVariantStandards } from "../_data/core-system"
import styles from "../design-system-v2.module.css"
import { CoreAlertDialogDemo, CoreTabsDemo } from "./core-interactive-standards"

const actionVariantLabels = {
  default: "대표 행동",
  secondary: "보조 행동",
  outline: "외곽선",
  ghost: "고스트",
  destructive: "삭제",
  link: "텍스트 행동",
} as const

const statusSpecimens = [
  { variant: "neutral", name: "Neutral", label: "초안", token: "--border", use: "분류·미결정" },
  { variant: "information", name: "Information", label: "검토 중", token: "--sys-action", use: "진행·검토·현재 선택" },
  { variant: "positive", name: "Positive", label: "공개", token: "--sys-positive", use: "완료·공개·정상" },
  { variant: "warning", name: "Warning", label: "보완 필요", token: "--sys-warning", use: "주의·보완·지연" },
  { variant: "danger", name: "Danger", label: "동기화 실패", token: "--sys-danger", use: "오류·실패·위험" },
] as const

function SpecimenHeader({
  index,
  title,
  source,
}: {
  index: string
  title: string
  source: string
}) {
  return (
    <header className={styles.primitiveSpecimenHeader}>
      <span>{index}</span>
      <h3>{title}</h3>
      <code translate="no">{source}</code>
    </header>
  )
}

function SpecValueRail({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <dl className={styles.specValueRail}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function SurfaceLabel({ mode, detail }: { mode: string; detail: string }) {
  return (
    <div className={styles.specimenSurfaceLabel}>
      <span>{mode}</span>
      <p>{detail}</p>
    </div>
  )
}

export function CorePrimitiveStandards() {
  return (
    <div className={styles.primitiveStandards}>
      <article id="standard-actions" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          index="P-01"
          title="Action / Button"
          source="@/components/ui/button.tsx"
        />

        <div className={styles.componentCanvas}>
          <SurfaceLabel mode="LIVE / WORKBENCH" detail="variant는 모양이 아니라 행동 위계로 선택합니다." />
          <div className={styles.actionVariantGrid}>
            {buttonVariantStandards.map((item) => (
              <article key={item.api}>
                <div>
                  <Button type="button" variant={item.api}>
                    {item.api === "destructive" ? <Trash2 data-icon="inline-start" aria-hidden="true" /> : null}
                    {actionVariantLabels[item.api]}
                  </Button>
                </div>
                <div className={styles.actionVariantContract}>
                  <code>{item.api}</code>
                  <span>fill {item.background} · rule {item.border}</span>
                </div>
                <p>{item.use}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.controlScale}>
          <div className={styles.controlScaleHeader}>
            <span>SIZE SCALE / ACTUAL HEIGHT</span>
            <p>청록 치수선과 control 높이가 1:1입니다.</p>
          </div>
          <div className={styles.controlScaleRows}>
            {buttonSizeStandards.map((item) => (
              <div
                key={item.api}
                className={styles.controlScaleRow}
                style={{ "--control-height": item.height } as CSSProperties}
              >
                <div className={styles.verticalMeasure} aria-hidden="true"><span>{item.height.replace("px", "")}</span></div>
                <Button type="button" size={item.api}>
                  {item.size} · {item.height.replace("px", "")}
                  {item.api === "touch" ? <ArrowRight data-icon="inline-end" aria-hidden="true" /> : null}
                </Button>
                <div className={styles.controlScaleMeta}>
                  <strong>{item.type}</strong>
                  <code>inset {item.padding}</code>
                  <p>{item.use}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.stateActionRail}>
          <span>REQUIRED STATES</span>
          <Button type="button" disabled>비활성</Button>
          <Button type="button" disabled focusableWhenDisabled aria-busy="true">
            <Spinner data-icon="inline-start" aria-label="저장 중" /> 저장 중…
          </Button>
          <Button type="button" size="icon-sm" aria-label="검색">
            <Search aria-hidden="true" />
          </Button>
        </div>
        <SpecValueRail items={[
          ["Radius", "0px"],
          ["Gap", "4 / 6 / 8px"],
          ["Icon", "12 / 14 / 16px"],
          ["Focus", "2px + 2px"],
          ["Motion", "160ms"],
        ]} />
        <p className={styles.primitiveDefinition}>
          채워진 대표 버튼을 반복하지 않습니다. Secondary는 16% fill과 42% rule, press는 1px 하강을 사용합니다. hover에는 shadow를 더하지 않습니다.
        </p>
      </article>

      <article id="standard-fields" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          index="P-02"
          title="Field / Input"
          source="@/components/ui/input.tsx · field.tsx"
        />

        <div className={styles.fieldSurfacePair}>
          <section className={styles.workbenchControlScope}>
            <SurfaceLabel mode="WORKBENCH" detail="Docs · console · dense tool" />
            <Field className={styles.demonstrationField}>
              <FieldLabel htmlFor="standard-input-workbench">프로젝트 검색</FieldLabel>
              <div className={styles.measuredControl}>
                <div className={styles.verticalMeasure} aria-hidden="true"><span>36</span></div>
                <Input
                  id="standard-input-workbench"
                  name="standard-input-workbench"
                  autoComplete="off"
                  placeholder="프로젝트 이름 입력…"
                />
              </div>
              <FieldDescription>label · control · description을 한 계약으로 봅니다.</FieldDescription>
            </Field>
          </section>
          <section className={styles.sheetControlScope}>
            <SurfaceLabel mode="SHEET / FOCUS" detail="Wiki · record · editorial form" />
            <Field className={styles.demonstrationField}>
              <FieldLabel htmlFor="standard-input-sheet">프로젝트 이름</FieldLabel>
              <Input
                id="standard-input-sheet"
                name="standard-input-sheet"
                autoComplete="off"
                defaultValue="StudyMate"
                className={styles.demonstratedFocus}
              />
              <FieldDescription>focus-visible은 2px outline과 2px offset입니다.</FieldDescription>
            </Field>
          </section>
        </div>

        <div className={styles.fieldStateRail}>
          <Field className={styles.workbenchControlScope} data-invalid="true">
            <FieldLabel htmlFor="standard-input-invalid">오류</FieldLabel>
            <Input
              id="standard-input-invalid"
              name="standard-input-invalid"
              autoComplete="off"
              aria-invalid="true"
              aria-describedby="standard-input-error"
              defaultValue="A"
            />
            <FieldError id="standard-input-error">이름을 2자 이상 입력하세요.</FieldError>
          </Field>
          <Field className={styles.workbenchControlScope} data-disabled="true">
            <FieldLabel htmlFor="standard-input-disabled">비활성</FieldLabel>
            <Input
              id="standard-input-disabled"
              name="standard-input-disabled"
              autoComplete="off"
              defaultValue="수정 권한 없음"
              disabled
            />
            <FieldDescription>조작할 수 없는 이유를 가까이 둡니다.</FieldDescription>
          </Field>
        </div>
        <SpecValueRail items={[
          ["Height", "36px"],
          ["Inset X", "12px"],
          ["Desktop type", "14 / 20 · 400"],
          ["Mobile type", "16 / 24 · 400"],
          ["Border / radius", "1px / 0px"],
        ]} />
        <p className={styles.primitiveDefinition}>
          surface가 달라도 geometry와 상태 계약은 같습니다. invalid는 Danger 8% fill, disabled는 Input 54% fill과 70% opacity를 사용합니다.
        </p>
      </article>

      <article id="standard-selection" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          index="P-03"
          title="Selection / Tabs"
          source="@/components/ui/tabs.tsx"
        />
        <div className={styles.componentCanvas}>
          <SurfaceLabel mode="LIVE SELECTION" detail="같은 화면 안에서 관련된 결과 묶음을 전환합니다." />
          <CoreTabsDemo />
        </div>
        <div className={styles.indicatorMeasure} aria-label="활성 표시선 2px 시각화">
          <span />
          <div><strong>2px</strong><p>active indicator · radius 0</p></div>
        </div>
        <SpecValueRail items={[
          ["Trigger", "36px"],
          ["Inset X", "12px"],
          ["Type", "14 / 20 · 600"],
          ["List / icon gap", "4 / 6px"],
          ["Focus", "2px + 2px"],
        ]} />
        <p className={styles.primitiveDefinition}>
          검색 조건과 조합되는 필터는 Tabs가 아니라 URL query를 가진 별도 filter control로 설계합니다.
        </p>
      </article>

      <article id="standard-status" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          index="P-04"
          title="Status / Badge"
          source="@/components/ui/badge.tsx"
        />
        <div className={styles.statusAtlas}>
          {statusSpecimens.map((item) => (
            <article key={item.variant} style={{ "--status-color": `var(${item.token})` } as CSSProperties}>
              <span className={styles.statusSignal} aria-hidden="true" />
              <div><code>{item.name}</code><p>{item.use}</p></div>
              <Badge variant={item.variant}>
                {item.variant === "positive" ? <Check data-icon="inline-start" aria-hidden="true" /> : null}
                {item.label}
              </Badge>
              <code>{item.token}</code>
            </article>
          ))}
        </div>
        <SpecValueRail items={[
          ["Height", "24px"],
          ["Inset X", "8px"],
          ["Type", "12 / 16 · 600"],
          ["Gap / icon", "4 / 12px"],
          ["Border / radius", "1px / 0px"],
        ]} />
        <p className={styles.primitiveDefinition}>
          Badge는 상태와 분류만 전달하므로 정적 Badge에는 motion을 주지 않습니다. 모집용 Signal Yellow는 캠페인 Local 색이며 Warning과 섞지 않습니다.
        </p>
      </article>

      <article id="standard-feedback" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          index="P-05"
          title="Feedback / Empty"
          source="@/components/ui/empty.tsx"
        />
        <div className={styles.feedbackCanvas}>
          <div className={styles.sheetControlScope}>
            <Empty className={styles.standardEmpty}>
              <EmptyHeader>
                <EmptyMedia variant="icon"><FilePlus2 aria-hidden="true" /></EmptyMedia>
                <EmptyTitle>아직 등록된 프로젝트가 없습니다.</EmptyTitle>
                <EmptyDescription>첫 프로젝트를 추가하거나 필터를 초기화해 다시 확인하세요.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button type="button" size="sm">프로젝트 추가</Button>
                <Button type="button" size="sm" variant="ghost">필터 초기화</Button>
              </EmptyContent>
            </Empty>
          </div>
          <aside className={styles.feedbackAnatomy} aria-label="Empty state 구성">
            <span>ANATOMY</span>
            <ol><li>현재 범위</li><li>비어 있는 이유</li><li>다음 행동</li></ol>
            <p>Loading·Error도 같은 결과 영역을 유지합니다.</p>
          </aside>
        </div>
        <SpecValueRail items={[
          ["Outer gap", "24px"],
          ["Padding", "24 / 48px"],
          ["Radius", "0px"],
          ["Media / icon", "40 / 24px"],
          ["Copy max", "384px"],
        ]} />
        <p className={styles.primitiveDefinition}>
          Media는 Action 8% fill과 Action 30% + rule 경계를 사용합니다. 별도 surface가 필요하면 Empty가 아니라 결과 영역의 부모가 결정합니다.
        </p>
      </article>

      <article id="standard-links" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          index="P-06"
          title="Navigation / Link"
          source="@/components/ui/text-link.tsx · buttonVariants"
        />
        <div className={styles.linkSurfacePair}>
          <nav aria-label="밝은 표면 링크 예시" className={`${styles.sheetControlScope} ${styles.linkLane}`}>
            <SurfaceLabel mode="SHEET" detail="읽기 흐름 속 명시적인 이동" />
            <TextLink href="/docs">문서 읽기 <ArrowRight aria-hidden="true" /></TextLink>
            <ExternalTextLink href="https://atlassian.design/" target="_blank">
              외부 레퍼런스 <ExternalLink aria-hidden="true" />
              <span className={styles.visuallyHidden}>새 창에서 열림</span>
            </ExternalTextLink>
          </nav>
          <nav aria-label="어두운 표면 링크 예시" className={`${styles.workbenchControlScope} ${styles.linkLane}`}>
            <SurfaceLabel mode="WORKBENCH" detail="버튼 모양의 이동은 Button API를 공유" />
            <Link href="/wiki" className={buttonVariants({ variant: "outline", size: "sm" })}>사람 위키</Link>
            <TextLink href="/docs">기술 문서 <ArrowRight aria-hidden="true" /></TextLink>
          </nav>
        </div>
        <SpecValueRail items={[
          ["Hit area", "min 44px"],
          ["Type", "14 / 20 · 600"],
          ["Gap / icon", "8 / 16px"],
          ["Underline offset", "4px"],
          ["Focus", "2px + 2px"],
        ]} />
        <p className={styles.primitiveDefinition}>
          URL이 바뀌는 이동은 Link, 현재 화면의 상태를 바꾸는 동작은 Button을 사용합니다. 새 창은 아이콘과 접근 가능한 문구로 함께 알립니다.
        </p>
      </article>

      <article id="standard-data" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          index="P-07"
          title="Data / Table"
          source="@/components/ui/table.tsx"
        />
        <div className={`${styles.standardTableWrap} ${styles.sheetControlScope}`}>
          <Table>
            <TableCaption>프로젝트 공개 상태 · 최근 업데이트 순</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>프로젝트</TableHead><TableHead>상태</TableHead><TableHead>파트</TableHead><TableHead className="text-right">업데이트</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow><TableCell className="font-medium">StudyMate</TableCell><TableCell><Badge variant="positive">공개</Badge></TableCell><TableCell>Frontend</TableCell><TableCell className="text-right font-mono text-xs tabular-nums">07.27</TableCell></TableRow>
              <TableRow><TableCell className="font-medium">CampusEats</TableCell><TableCell><Badge variant="information">검토 중</Badge></TableCell><TableCell>Product</TableCell><TableCell className="text-right font-mono text-xs tabular-nums">07.25</TableCell></TableRow>
              <TableRow><TableCell className="font-medium">Session Archive</TableCell><TableCell><Badge variant="warning">보완 필요</Badge></TableCell><TableCell>Backend</TableCell><TableCell className="text-right font-mono text-xs tabular-nums">07.18</TableCell></TableRow>
            </TableBody>
          </Table>
        </div>
        <div className={styles.rowMeasure} aria-label="표 행 높이 시각화"><span /><strong>48px body row</strong><code>12px block inset</code></div>
        <SpecValueRail items={[
          ["Header", "40px"],
          ["Header type", "14 / 20 · 600"],
          ["Cell inset", "12px"],
          ["Body type", "14 / 24 · 400"],
          ["Compact", "horizontal scroll"],
        ]} />
        <p className={styles.primitiveDefinition}>
          열 제목과 비교 순서를 유지하고 숫자는 tabular figure로 정렬합니다. 정적 행에는 hover를 쓰지 않고, 링크나 행 동작이 있는 경우에만 <code>interactive</code>를 지정합니다.
        </p>
      </article>

      <article id="standard-overlay" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          index="P-08"
          title="Overlay / Confirmation"
          source="@/components/ui/alert-dialog.tsx"
        />
        <div className={styles.overlayDemo}>
          <div className={styles.layerDiagram} aria-hidden="true">
            <span>BACKDROP · 72%</span>
            <div><span>SURFACE · 512 MAX</span><i /><i /><i /></div>
          </div>
          <div className={styles.overlayAction}>
            <span className={styles.primitiveBlockLabel}>DESTRUCTIVE FLOW</span>
            <strong>대상과 결과를 다시 말합니다.</strong>
            <p>확인 버튼은 “확인” 대신 실행될 행동을 구체적으로 씁니다.</p>
            <CoreAlertDialogDemo />
          </div>
        </div>
        <SpecValueRail items={[
          ["Max width", "512px"],
          ["Padding / gap", "24 / 16px"],
          ["Radius", "0px"],
          ["Backdrop", "72%"],
          ["Enter / exit", "260 / 210ms"],
        ]} />
        <p className={styles.primitiveDefinition}>
          Overlay는 focus trap, Escape, 취소, focus return을 구현합니다. action은 compact에서 44px, 640px 이상에서 36px이며 긴 내용은 viewport 안에서 스크롤합니다.
        </p>
      </article>
    </div>
  )
}
