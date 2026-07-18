import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Filter,
  ShieldCheck,
  Users,
} from "lucide-react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { CoreSearchField } from "../_components/core-search-field";
import { SectionHeader } from "../_components/section-header";
import { SemanticBadge } from "../_components/semantic-badge";
import { SpecimenFrame } from "../_components/specimen-frame";

const filterChips = [
  { label: "전체", count: 18, active: true },
  { label: "Frontend", count: 8, active: false },
  { label: "Backend", count: 6, active: false },
  { label: "React", count: 5, active: false },
  { label: "검수 완료", count: 12, active: false },
] as const;

export function ControlSpecimen() {
  return (
    <>
      <section>
        <SectionHeader
          title="Inputs & Forms"
          id="inputs"
          index="08"
          eyebrow="primitive"
        />
        <div className="grid gap-6 md:grid-cols-2">
          <SpecimenFrame
            title="검색 입력"
            description="아이콘, 단축키, 보조 설명, 포커스 링을 더하되 불필요한 장식 재료는 늘리지 않습니다."
            tokens={["Input", "search", "focus"]}
          >
            <div className="rounded-lg border-0 bg-background/35 p-3 elevation-1">
              <CoreSearchField
                id="component-search"
                label="디자인 시스템 검색"
                placeholder="예: 버튼, 프로젝트 카드, 성공 상태…"
                shortcut="⌘ K"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 text-xs text-muted-foreground">
                <span>
                  검색 입력은 한 줄 높이를 고정해 주변 레이아웃을 흔들지
                  않습니다.
                </span>
                <span className="rounded-sm border border-secondary/25 bg-secondary/10 px-1.5 py-0.5 font-mono text-[10px] text-secondary">
                  준비됨
                </span>
              </div>
            </div>
          </SpecimenFrame>

          <SpecimenFrame
            title="입력 상태"
            description="기본, 비활성, 오류 상태는 같은 기준선을 유지하고 원인만 또렷하게 바꿉니다."
            tokens={["default", "disabled", "invalid"]}
          >
            <FieldGroup className="gap-4 rounded-lg border-0 bg-background/35 p-3 elevation-1">
              <Field className="gap-1.5">
                <FieldLabel htmlFor="project-name" className="text-xs text-muted-foreground">
                  기본 입력
                </FieldLabel>
                <Input
                  id="project-name"
                  name="project-name"
                  autoComplete="off"
                  placeholder="예: 캠퍼스 맵 빌더…"
                />
                <FieldDescription className="text-xs">
                  프로젝트 목록과 상세 화면에서 같은 이름을 사용합니다.
                </FieldDescription>
              </Field>
              <Field data-disabled="true" className="gap-1.5">
                <FieldLabel htmlFor="approved-name" className="text-xs text-muted-foreground">
                  비활성 입력
                </FieldLabel>
                <Input
                  id="approved-name"
                  name="approved-name"
                  autoComplete="off"
                  placeholder="승인 후 입력할 수 있습니다…"
                  disabled
                />
              </Field>
              <Field data-invalid="true" className="gap-1.5">
                <FieldLabel htmlFor="student-id" className="flex items-center gap-1.5 text-xs text-destructive">
                  <AlertCircle className="size-3.5" />
                  오류 입력
                </FieldLabel>
                <Input
                  id="student-id"
                  name="student-id"
                  autoComplete="off"
                  placeholder="예: TUK-000…"
                  aria-invalid="true"
                  aria-describedby="student-id-error"
                />
                <FieldError id="student-id-error">
                  TUK-000 형식으로 다시 입력하세요.
                </FieldError>
              </Field>
              <Field className="gap-1.5">
                <FieldLabel htmlFor="track-select" className="text-xs text-muted-foreground">
                  트랙 선택
                </FieldLabel>
                <Select defaultValue="frontend" name="track">
                  <SelectTrigger id="track-select" className="w-full">
                    <SelectValue placeholder="트랙 선택…" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="design">기획·디자인</SelectItem>
                    <SelectItem value="frontend">프론트엔드</SelectItem>
                    <SelectItem value="backend">백엔드</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </SpecimenFrame>
        </div>
      </section>

      <section>
        <SectionHeader
          title="Tabs & Chips"
          id="tabs"
          index="09"
          eyebrow="primitive"
        />
        <div className="grid gap-6 md:grid-cols-2">
          <SpecimenFrame
            title="분할 탭"
            description="탭은 조용한 segmented control로 두고, 선택 상태만 명확하게 보이도록 합니다."
            tokens={["Tabs", "selected", "content"]}
          >
            <Tabs defaultValue="summary" className="w-full">
              <TabsList className="grid h-11 w-full max-w-md grid-cols-3 rounded-lg border-0 bg-muted/45 p-1 elevation-1">
                <TabsTrigger value="summary">요약</TabsTrigger>
                <TabsTrigger value="members">멤버</TabsTrigger>
                <TabsTrigger value="settings">설정</TabsTrigger>
              </TabsList>
              <TabsContent
                value="summary"
                className="mt-3 rounded-lg border border-border bg-background/35 p-3"
              >
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-foreground">
                    <ShieldCheck className="size-4 text-secondary" /> 선택
                    상태가 콘텐츠 범위를 바꿉니다
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    선택됨
                  </span>
                </div>
              </TabsContent>
              <TabsContent
                value="members"
                className="mt-3 rounded-lg border border-border bg-background/35 p-3 text-sm text-muted-foreground"
              >
                멤버 범위의 콘텐츠가 같은 자리에서 전환됩니다.
              </TabsContent>
              <TabsContent
                value="settings"
                className="mt-3 rounded-lg border border-border bg-background/35 p-3 text-sm text-muted-foreground"
              >
                설정 콘텐츠는 같은 표면 규칙을 공유합니다.
              </TabsContent>
            </Tabs>
          </SpecimenFrame>

          <SpecimenFrame
            title="필터 칩"
            description="칩은 작은 컨트롤이므로 선택 fill, 글자 대비, 숫자 간격, 테두리 무게가 모두 읽혀야 합니다."
            tokens={["filter", "count", "selected"]}
          >
            <div className="grid gap-3 rounded-lg border-0 bg-background/35 p-3 elevation-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Filter className="size-3.5 text-secondary" />
                필터 세트
              </div>
              <ToggleGroup
                type="multiple"
                defaultValue={filterChips.filter((chip) => chip.active).map((chip) => chip.label)}
                variant="outline"
                aria-label="프로젝트 필터"
                className="flex w-full flex-wrap justify-start gap-2 shadow-none"
              >
                {filterChips.map((chip) => (
                  <ToggleGroupItem
                    key={chip.label}
                    value={chip.label}
                    aria-label={`${chip.label} 필터`}
                    className="h-8 flex-none rounded-md border border-border px-3 text-xs data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                  >
                    {chip.label}
                    <span className="font-mono text-[10px] tabular-nums opacity-70">
                      {chip.count}
                    </span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </SpecimenFrame>
        </div>
      </section>

      <section>
        <SectionHeader
          title="Badges"
          id="badges"
          index="10"
          eyebrow="primitive"
        />
        <SpecimenFrame
          title="배지 용어"
          description="기수, 트랙, 기술 스택, 상태를 같은 크기와 밀도로 보여줍니다. 의미 없는 장식 badge는 만들지 않습니다."
        >
          <div className="flex flex-wrap gap-2">
            <SemanticBadge tone="cohort">
              13기
            </SemanticBadge>
            <SemanticBadge tone="neutral">
              <FileText className="size-3" aria-hidden="true" />
              세션
            </SemanticBadge>
            <SemanticBadge tone="success">
              <CheckCircle2 className="size-3" aria-hidden="true" />
              자료 공개
            </SemanticBadge>
            <SemanticBadge tone="frontend">
              Frontend
            </SemanticBadge>
            <SemanticBadge tone="backend">
              Backend
            </SemanticBadge>
            <SemanticBadge tone="technology" translate="no">
              React
            </SemanticBadge>
            <SemanticBadge tone="success">
              <Users className="size-3" aria-hidden="true" />
              검수 완료
            </SemanticBadge>
          </div>
        </SpecimenFrame>
      </section>
    </>
  );
}
