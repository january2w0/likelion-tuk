import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  FilePlus2,
  RotateCcw,
  Search,
  SearchX,
  Trash2,
  TriangleAlert,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { DocsCodeBlock } from "@/components/ui/docs-code-block";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SearchField } from "@/components/ui/search-field";
import { Spinner } from "@/components/ui/spinner";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ExternalTextLink, TextLink } from "@/components/ui/text-link";

import { buttonSizeStandards, buttonVariantStandards } from "../_data/core-system";
import styles from "../design-system.module.css";
import { AlertDialogLiveTrigger } from "./alert-dialog-live-trigger";
import { CoreSelectionDemo } from "./core-interactive-standards";
import { OnThisPageDemo } from "./on-this-page-demo";

const actionVariantLabels = {
  default: "대표 행동",
  secondary: "보조 행동",
  outline: "외곽선",
  ghost: "고스트",
  destructive: "삭제",
  link: "텍스트 행동",
} as const;

const statusSpecimens = [
  { tone: "neutral", name: "Neutral", label: "초안", token: "--border", use: "분류·미결정" },
  { tone: "information", name: "Information", label: "검토 중", token: "--status-information", use: "진행·검토·정보" },
  { tone: "positive", name: "Positive", label: "공개", token: "--status-positive", use: "완료·공개·정상" },
  { tone: "warning", name: "Warning", label: "보완 필요", token: "--status-warning", use: "주의·보완·지연" },
  { tone: "danger", name: "Danger", label: "동기화 실패", token: "--status-danger", use: "오류·실패·위험" },
] as const;

const buttonUsageCode = `import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ProjectActions() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button type="button">프로젝트 추가</Button>
      <Button type="button" variant="outline">
        문서 보기
        <ArrowRight data-icon="inline-end" aria-hidden="true" />
      </Button>
    </div>
  )
}`;

const searchUsageCode = `import { SearchField } from "@/components/ui/search-field"

<SearchField
  id="project-search"
  label="프로젝트 검색"
  name="project-search"
  placeholder="이름 또는 파트로 검색…"
  description="이름과 파트를 함께 검색합니다."
/>`;

const selectionUsageCode = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="overview">
  <TabsList aria-label="프로젝트 상세 보기">
    <TabsTrigger value="overview">개요</TabsTrigger>
    <TabsTrigger value="activity">활동</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">프로젝트 개요</TabsContent>
  <TabsContent value="activity">최근 활동</TabsContent>
</Tabs>`;

const statusUsageCode = `import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/ui/status-badge"

<div className="flex items-center gap-2">
  <Badge variant="neutral">Frontend</Badge>
  <StatusBadge tone="positive">공개</StatusBadge>
</div>`;

const emptyUsageCode = `import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"

<Empty size="compact">
  <EmptyHeader>
    <EmptyTitle>등록된 프로젝트가 없습니다.</EmptyTitle>
    <EmptyDescription>첫 프로젝트를 추가해 시작하세요.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button size="sm">프로젝트 추가</Button></EmptyContent>
</Empty>`;

const linkUsageCode = `import { ArrowRight } from "lucide-react"
import { TextLink } from "@/components/ui/text-link"

<p>
  시작하기 전에 <TextLink href="/docs" mode="inline">환경 설정 문서</TextLink>를 확인하세요.
</p>
<TextLink href="/docs">
  기술 문서 <ArrowRight aria-hidden="true" />
</TextLink>`;

const breadcrumbUsageCode = `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/docs">문서</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbLink href="/docs">시작하기</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>소개</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`;

const onThisPageUsageCode = `import { OnThisPage } from "@/components/ui/on-this-page"

<OnThisPage
  items={[
    { id: "role", label: "문서의 역할" },
    { id: "tracks", label: "4개의 트랙" },
    { id: "usage", label: "사용 방법" },
  ]}
  activeId="role"
/>`;

const tableUsageCode = `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatusBadge } from "@/components/ui/status-badge"

<Table>
  <TableCaption>최근 업데이트 순 · 3개 프로젝트</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>프로젝트</TableHead>
      <TableHead>상태</TableHead>
      <TableHead className="text-right">업데이트</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow interactive>
      <TableCell>StudyMate</TableCell>
      <TableCell><StatusBadge tone="positive">공개</StatusBadge></TableCell>
      <TableCell className="text-right tabular-nums">07.27</TableCell>
    </TableRow>
  </TableBody>
</Table>`;

const dialogUsageCode = `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" />}>
    프로젝트 삭제
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>StudyMate 프로젝트를 삭제할까요?</AlertDialogTitle>
      <AlertDialogDescription>
        공개 이미지 4개와 활동 기록 18개가 함께 제거됩니다. 이 작업은 되돌릴 수 없습니다.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>취소</AlertDialogCancel>
      <AlertDialogAction variant="destructive">StudyMate 삭제</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`;

function SpecimenHeader({
  title,
}: {
  title: string;
}) {
  return (
    <header className={styles.primitiveSpecimenHeader}>
      <div className={styles.primitiveSpecimenCopy}>
        <h3>{title}</h3>
      </div>
    </header>
  );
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
  );
}

function SurfaceLabel({ mode, detail }: { mode: string; detail: string }) {
  return (
    <div className={styles.specimenSurfaceLabel}>
      <span>{mode}</span>
      <p>{detail}</p>
    </div>
  );
}

function SurfaceExample({
  mode,
  detail,
  children,
}: {
  mode: "WORKBENCH" | "SHEET";
  detail: string;
  children: ReactNode;
}) {
  const surface = mode === "WORKBENCH" ? "workbench" : "sheet";
  const scope = mode === "WORKBENCH" ? styles.workbenchControlScope : styles.sheetControlScope;

  return (
    <section data-surface={surface} className={`${scope} ${styles.surfaceExample}`}>
      <SurfaceLabel mode={mode} detail={detail} />
      <div className={styles.surfaceExampleBody}>{children}</div>
    </section>
  );
}

function SpecimenCodeDisclosure({
  filename,
  code,
}: {
  filename: string;
  code: string;
}) {
  return (
    <details className={styles.specimenDisclosure}>
      <summary>
        <ChevronRight aria-hidden="true" />
        <span className={styles.specimenCodeLabel}>코드 보기</span>
        <span className={styles.specimenCodeLabelOpen}>코드 닫기</span>
      </summary>
      <div className={styles.specimenDisclosureContent}>
        <DocsCodeBlock language={filename.split(".").pop() ?? "plain text"} code={code} />
      </div>
    </details>
  );
}

export function CorePrimitiveStandards() {
  return (
    <div className={styles.primitiveStandards}>
      <article id="standard-actions" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          title="Action / Button"
        />

        <div className={styles.surfaceSpecimenPair}>
          <SurfaceExample mode="WORKBENCH" detail="Docs · console · dark tool">
            <div className={styles.actionContext}>
              <div><span>프로젝트</span><strong>12개의 결과</strong></div>
              <div>
                <Button type="button">프로젝트 추가</Button>
                <Button type="button" variant="outline">문서 보기</Button>
              </div>
            </div>
          </SurfaceExample>
          <SurfaceExample mode="SHEET" detail="Wiki · record · editorial">
            <div className={styles.actionContext}>
              <div><span>개인 기록</span><strong>최근 수정 07.27</strong></div>
              <div>
                <Button type="button">기록 저장</Button>
                <Button type="button" variant="outline">미리보기</Button>
              </div>
            </div>
          </SurfaceExample>
        </div>
        <SpecimenCodeDisclosure filename="project-actions.tsx" code={buttonUsageCode} />

        <div className={styles.componentCanvas} data-surface="workbench">
          <SurfaceLabel mode="VARIANTS" detail="한 화면에서 위계 차이만 빠르게 비교합니다." />
          <div className={styles.buttonVariantStage}>
            {buttonVariantStandards.map((item) => (
              <div key={item.api} className={styles.buttonVariantItem}>
                <Button type="button" variant={item.api}>
                  {item.api === "destructive" ? <Trash2 data-icon="inline-start" aria-hidden="true" /> : null}
                  {actionVariantLabels[item.api]}
                </Button>
                <span>{item.variant}</span>
                <code>{item.api}</code>
              </div>
            ))}
          </div>
          <details className={`${styles.specimenDisclosure} ${styles.variantDisclosure}`}>
            <summary>
              <ChevronRight aria-hidden="true" />
              <span>위계 선택 기준</span>
            </summary>
            <div className={styles.variantContractList}>
              {buttonVariantStandards.map((item) => (
                <article key={item.api}>
                  <div>
                    <strong>{item.variant}</strong>
                    <code>{item.api}</code>
                  </div>
                  <p>{item.use}</p>
                  <dl>
                    <div><dt>REST</dt><dd>{item.rest}</dd></div>
                    <div><dt>HOVER</dt><dd>{item.hover}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </details>
        </div>

        <div className={styles.controlScale} data-surface="workbench">
          <div className={styles.controlScaleHeader}>
            <span>SIZES</span>
            <p>색을 제거하고 실제 높이와 label 밀도만 비교합니다.</p>
          </div>
          <div className={styles.controlScaleRows}>
            {buttonSizeStandards.map((item) => (
              <div
                key={item.api}
                className={styles.controlScaleRow}
              >
                <Button type="button" size={item.api} variant="outline">
                  {item.size}
                  {item.api === "touch" ? <ArrowRight data-icon="inline-end" aria-hidden="true" /> : null}
                </Button>
                <div className={styles.controlScaleMeta}>
                  <strong>{item.height}</strong>
                  <code>{item.api}</code>
                  <p>{item.use}</p>
                </div>
              </div>
            ))}
          </div>
          <details className={`${styles.specimenDisclosure} ${styles.variantDisclosure}`}>
            <summary>
              <ChevronRight aria-hidden="true" />
              <span>크기 규격</span>
            </summary>
            <div className={styles.sizeContractList}>
              {buttonSizeStandards.map((item) => (
                <article key={item.api}>
                  <div>
                    <strong>{item.size}</strong>
                    <code>{item.api}</code>
                  </div>
                  <p>{item.use}</p>
                  <dl>
                    <div><dt>HEIGHT</dt><dd>{item.height}</dd></div>
                    <div><dt>TYPE</dt><dd>{item.type} · {item.weight}</dd></div>
                    <div><dt>INSET</dt><dd>{item.padding}</dd></div>
                    <div><dt>GAP</dt><dd>{item.gap}</dd></div>
                    <div><dt>ICON</dt><dd>{item.icon}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </details>
        </div>

        <div className={styles.stateActionRail} data-surface="workbench">
          <span>REQUIRED STATES</span>
          <Button type="button" disabled>비활성</Button>
          <Button type="button" variant="secondary" disabled focusableWhenDisabled aria-busy="true">
            <Spinner data-icon="inline-start" aria-hidden="true" /> 저장 중…
          </Button>
          <Button type="button" size="icon-sm" variant="outline" aria-label="검색">
            <Search data-icon="inline-start" aria-hidden="true" />
          </Button>
        </div>

        <SpecValueRail items={[
          ["Radius", "0px"],
          ["Gap", "4 / 6 / 8px"],
          ["Icon", "12 / 14 / 16px"],
          ["Focus", "2px + 2px"],
          ["Motion", "150ms · translateY(1px)"],
        ]} />
      </article>

      <article id="standard-fields" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          title="Field / Search"
        />

        <div className={styles.surfaceSpecimenPair}>
          <SurfaceExample mode="WORKBENCH" detail="아이콘·shortcut·result meta">
            <SearchField
              id="standard-search-workbench"
              label="프로젝트 검색"
              placeholder="이름 또는 파트로 검색…"
              description="이름과 파트를 함께 검색합니다."
              status="12개 결과"
              shortcut="/"
            />
          </SurfaceExample>
          <SurfaceExample mode="SHEET" detail="입력값·clear affordance">
            <SearchField
              id="standard-search-sheet"
              label="구성원 검색"
              defaultValue="이우영"
              description="이름, 학번 또는 파트로 검색합니다."
              status="1개 결과"
            />
          </SurfaceExample>
        </div>
        <SpecimenCodeDisclosure filename="project-search.tsx" code={searchUsageCode} />

        <div className={styles.fieldStateRail} data-surface="workbench">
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
            <Input id="standard-input-disabled" name="standard-input-disabled" defaultValue="수정 권한 없음" disabled />
            <FieldDescription>조작할 수 없는 이유를 가까이 둡니다.</FieldDescription>
          </Field>
          <Field className={styles.workbenchControlScope}>
            <FieldLabel htmlFor="standard-input-readonly">읽기 전용</FieldLabel>
            <Input id="standard-input-readonly" name="standard-input-readonly" defaultValue="2025156015" readOnly />
            <FieldDescription>값은 선택·복사할 수 있습니다.</FieldDescription>
          </Field>
        </div>
        <SpecValueRail items={[
          ["Height", "36px / 44px"],
          ["Inset X", "12px"],
          ["Type", "14/20 · mobile 16/24"],
          ["Meta", "12 / 16 · 400–600"],
          ["Border · radius · focus", "1px · 0px · 3px ring"],
        ]} />
      </article>

      <article id="standard-selection" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          title="Selection / View & Filter"
        />
        <CoreSelectionDemo />
        <SpecimenCodeDisclosure filename="project-view.tsx" code={selectionUsageCode} />
        <div className={styles.indicatorMeasure} role="img" aria-label="활성 표시선 2px 시각화">
          <span />
          <div><strong>2px</strong><p>active indicator · radius 0</p></div>
        </div>
        <SpecValueRail items={[
          ["Trigger", "36px"],
          ["Inset X", "12px"],
          ["Type", "14 / 20 · 600"],
          ["List / item gap", "4 / 6px"],
          ["Focus", "2px + 2px"],
        ]} />
      </article>

      <article id="standard-status" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          title="Status / Badge"
        />

        <div className={styles.surfaceSpecimenPair}>
          <SurfaceExample mode="WORKBENCH" detail="상태 1개 · 메타데이터는 neutral">
            <div className={styles.statusContextRow}>
              <div><strong>CampusEats</strong><span>최근 검토 07.25</span></div>
              <div><Badge variant="neutral">Product</Badge><StatusBadge tone="information">검토 중</StatusBadge></div>
            </div>
          </SurfaceExample>
          <SurfaceExample mode="SHEET" detail="색은 좁은 면적에서만 의미 전달">
            <div className={styles.statusContextRow}>
              <div><strong>StudyMate</strong><span>최근 공개 07.27</span></div>
              <div><Badge variant="neutral">Frontend</Badge><StatusBadge tone="positive">공개</StatusBadge></div>
            </div>
          </SurfaceExample>
        </div>
        <SpecimenCodeDisclosure filename="project-status.tsx" code={statusUsageCode} />

        <div className={`${styles.statusAtlas} ${styles.workbenchControlScope}`} data-surface="workbench">
          {statusSpecimens.map((item) => (
            <article key={item.tone}>
              <div><code>{item.name}</code><p>{item.use}</p></div>
              <StatusBadge tone={item.tone}>{item.label}</StatusBadge>
              <code>{item.token}</code>
            </article>
          ))}
        </div>
        <SpecValueRail items={[
          ["Height", "24px"],
          ["Inset X", "8px"],
          ["Type", "12 / 16 · 600"],
          ["Indicator", "6px round"],
          ["Border / radius", "1px / 0px"],
        ]} />
      </article>

      <article id="standard-feedback" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          title="Feedback / Result State"
        />
        <div className={`${styles.resultStateGrid} ${styles.sheetControlScope}`} data-surface="sheet">
          <SurfaceLabel mode="SHEET / RESULT REGION" detail="first-use · filtered-empty · error" />
          <article>
            <span className={styles.scenarioLabel}>FIRST USE</span>
            <Empty size="compact" className={styles.resultState}>
              <EmptyHeader>
                <EmptyMedia variant="icon"><FilePlus2 aria-hidden="true" /></EmptyMedia>
                <EmptyTitle>아직 등록된 프로젝트가 없습니다.</EmptyTitle>
                <EmptyDescription>첫 프로젝트를 추가해 결과 영역을 시작하세요.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent><Button type="button" size="sm">프로젝트 추가</Button></EmptyContent>
            </Empty>
          </article>
          <article>
            <span className={styles.scenarioLabel}>FILTERED EMPTY</span>
            <Empty size="compact" className={styles.resultState}>
              <EmptyHeader>
                <EmptyMedia variant="icon" tone="neutral"><SearchX aria-hidden="true" /></EmptyMedia>
                <EmptyTitle>조건에 맞는 결과가 없습니다.</EmptyTitle>
                <EmptyDescription>검색어를 지우거나 필터 범위를 넓혀 보세요.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent><Button type="button" size="sm" variant="outline">필터 초기화</Button></EmptyContent>
            </Empty>
          </article>
          <article>
            <span className={styles.scenarioLabel}>ERROR / RETRY</span>
            <Empty size="compact" className={styles.resultState}>
              <EmptyHeader>
                <EmptyMedia variant="icon" tone="danger"><TriangleAlert aria-hidden="true" /></EmptyMedia>
                <EmptyTitle>프로젝트를 불러오지 못했습니다.</EmptyTitle>
                <EmptyDescription>연결을 확인한 뒤 같은 위치에서 다시 시도하세요.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button type="button" size="sm" variant="destructive"><RotateCcw data-icon="inline-start" aria-hidden="true" /> 다시 시도</Button>
              </EmptyContent>
            </Empty>
          </article>
        </div>
        <SpecimenCodeDisclosure filename="project-empty.tsx" code={emptyUsageCode} />
        <SpecValueRail items={[
          ["Default padding", "24 / 48px"],
          ["Compact padding", "24px"],
          ["Media / icon", "40 / 24px"],
          ["Copy max", "384px"],
          ["Action count", "0–2"],
        ]} />
      </article>

      <article id="standard-links" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          title="Navigation / Link"
        />
        <div className={styles.surfaceSpecimenPair}>
          <SurfaceExample mode="WORKBENCH" detail="inline은 본문 rhythm을 상속">
            <div className={styles.linkComposition}>
              <p>
                설치 전 <TextLink href="/docs" mode="inline">환경 설정 문서</TextLink>를 확인하고 프로젝트를 시작하세요.
              </p>
              <TextLink href="/docs">기술 문서 <ArrowRight aria-hidden="true" /></TextLink>
            </div>
          </SurfaceExample>
          <SurfaceExample mode="SHEET" detail="standalone은 44px hit area">
            <div className={styles.linkComposition}>
              <p>
                색 기준은 <ExternalTextLink href="https://atlassian.design/" target="_blank" mode="inline">외부 레퍼런스<ExternalLink aria-hidden="true" /><span className={styles.visuallyHidden}>새 창에서 열림</span></ExternalTextLink>와 함께 검증합니다.
              </p>
              <TextLink href="/wiki">사람 위키 <ArrowRight aria-hidden="true" /></TextLink>
            </div>
          </SurfaceExample>
        </div>
        <SpecimenCodeDisclosure filename="project-links.tsx" code={linkUsageCode} />
        <SpecValueRail items={[
          ["Inline", "inherit type / line"],
          ["Standalone", "min 44px"],
          ["Gap / icon", "8 / 16px"],
          ["Underline offset", "4px"],
          ["Focus", "2px + 2px"],
        ]} />
      </article>

      <article id="standard-breadcrumb" className={styles.primitiveSpecimen}>
        <SpecimenHeader title="Navigation / Breadcrumb" />
        <div className={styles.surfaceSpecimenPair}>
          <SurfaceExample mode="WORKBENCH" detail="상위 경로는 링크 · 현재 위치는 텍스트">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink href="/docs">문서</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbLink href="/docs">시작하기</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>소개</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </SurfaceExample>
          <SurfaceExample mode="SHEET" detail="긴 경로는 중간 단계를 접어 유지">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink href="/projects">프로젝트</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>활동 기록</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </SurfaceExample>
        </div>
        <SpecimenCodeDisclosure filename="docs-breadcrumb.tsx" code={breadcrumbUsageCode} />
        <SpecValueRail items={[
          ["Semantics", "nav > ol"],
          ["Current", "aria-current=page"],
          ["Separator", "presentation"],
          ["Type", "12.48 / 16.85 · 400"],
          ["Focus", "2px + 2px"],
        ]} />
      </article>

      <article id="standard-on-this-page" className={styles.primitiveSpecimen}>
        <SpecimenHeader title="Navigation / On this page" />
        <div className={styles.surfaceSpecimenPair}>
          <SurfaceExample mode="WORKBENCH" detail="현재 섹션은 선과 텍스트로 함께 표시">
            <OnThisPageDemo
              className="max-w-64"
              items={[
                { id: "role", label: "문서의 역할" },
                { id: "tracks", label: "4개의 트랙" },
                { id: "usage", label: "사용 방법" },
                { id: "flow", label: "학습 플로우" },
              ]}
              initialActiveId="role"
            />
          </SurfaceExample>
          <SurfaceExample mode="SHEET" detail="하위 제목은 한 단계 들여쓰기">
            <OnThisPageDemo
              className="max-w-64"
              title="Page outline"
              items={[
                { id: "foundation", label: "Foundation" },
                { id: "practice", label: "Practice", level: 3 },
                { id: "collaboration", label: "Collaboration", level: 3 },
                { id: "ship", label: "Ship" },
              ]}
              initialActiveId="practice"
            />
          </SurfaceExample>
        </div>
        <SpecimenCodeDisclosure filename="docs-page-outline.tsx" code={onThisPageUsageCode} />
        <SpecValueRail items={[
          ["Semantics", "nav > ol"],
          ["Current", "aria-current=location"],
          ["Levels", "2 / 3"],
          ["Type", "12.48 / 16.85 · 400"],
          ["Focus", "2px + 2px"],
        ]} />
      </article>

      <article id="standard-data" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          title="Data / Table"
        />
        <div className={`${styles.standardTableWrap} ${styles.sheetControlScope}`} data-surface="sheet">
          <SurfaceLabel mode="SHEET / TABLE" detail="명사형 열 · 행 hover · 숫자 정렬" />
          <Table
            containerClassName={styles.standardTableContainer}
            containerProps={{
              role: "region",
              tabIndex: 0,
              "aria-label": "프로젝트 표 가로 스크롤 영역",
            }}
          >
            <TableCaption>최근 업데이트 순 · 3개 프로젝트</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">프로젝트</TableHead>
                <TableHead scope="col">상태</TableHead>
                <TableHead scope="col">파트</TableHead>
                <TableHead scope="col" className="text-right">업데이트</TableHead>
                <TableHead scope="col" className="text-right"><span className={styles.visuallyHidden}>이동</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow interactive>
                <TableCell className={styles.tableEntityCell}><strong>StudyMate</strong></TableCell>
                <TableCell><StatusBadge tone="positive">공개</StatusBadge></TableCell>
                <TableCell><Badge variant="neutral">Frontend</Badge></TableCell>
                <TableCell className="text-right font-mono text-xs tabular-nums"><time dateTime="2026-07-27">07.27</time></TableCell>
                <TableCell className="text-right"><TextLink href="/projects" mode="inline">상세 <ArrowUpRight aria-hidden="true" /></TextLink></TableCell>
              </TableRow>
              <TableRow interactive>
                <TableCell className={styles.tableEntityCell}><strong>CampusEats</strong></TableCell>
                <TableCell><StatusBadge tone="information">검토 중</StatusBadge></TableCell>
                <TableCell><Badge variant="neutral">Product</Badge></TableCell>
                <TableCell className="text-right font-mono text-xs tabular-nums"><time dateTime="2026-07-25">07.25</time></TableCell>
                <TableCell className="text-right"><TextLink href="/projects" mode="inline">상세 <ArrowUpRight aria-hidden="true" /></TextLink></TableCell>
              </TableRow>
              <TableRow interactive>
                <TableCell className={styles.tableEntityCell}><strong>Session Archive</strong></TableCell>
                <TableCell><StatusBadge tone="warning">보완 필요</StatusBadge></TableCell>
                <TableCell><Badge variant="neutral">Backend</Badge></TableCell>
                <TableCell className="text-right font-mono text-xs tabular-nums"><time dateTime="2026-07-18">07.18</time></TableCell>
                <TableCell className="text-right"><TextLink href="/projects" mode="inline">상세 <ArrowUpRight aria-hidden="true" /></TextLink></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        <SpecimenCodeDisclosure filename="project-table.tsx" code={tableUsageCode} />
        <div className={styles.rowMeasure} role="img" aria-label="표 행 최소 높이 시각화"><span /><strong>48px minimum row</strong><code>grows with wrapped content</code></div>
        <SpecValueRail items={[
          ["Header", "40px"],
          ["Cell inset", "12px"],
          ["Body minimum", "48px"],
          ["Numeric", "right / tabular"],
          ["Compact", "horizontal scroll"],
        ]} />
      </article>

      <article id="standard-overlay" className={styles.primitiveSpecimen}>
        <SpecimenHeader
          title="Dialog / Alert dialog"
        />
        <div className={`${styles.dialogSpecimenCanvas} ${styles.workbenchControlScope}`} data-surface="workbench">
          <SurfaceLabel mode="ALERT DIALOG" detail="되돌릴 수 없는 작업에만 사용" />
          <div className={styles.dialogSpecimenStage}>
            <AlertDialogLiveTrigger />
          </div>
        </div>
        <SpecimenCodeDisclosure filename="delete-project.tsx" code={dialogUsageCode} />
        <SpecValueRail items={[
          ["Pattern", "AlertDialog"],
          ["Use", "되돌릴 수 없는 작업"],
          ["First focus", "취소"],
          ["Action label", "대상 + 삭제"],
          ["Surface", "Dialog 공통"],
        ]} />
      </article>
    </div>
  );
}
