import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Filter,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { SectionHeader } from "../_components/section-header";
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
              <label className="input-focus-glow flex h-12 items-center gap-3 rounded-md border border-input bg-muted/25 px-3 text-sm text-muted-foreground">
                <Search className="size-4 text-secondary" />
                <span className="sr-only">검색</span>
                <Input
                  className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                  placeholder="컴포넌트, 페이지, 토큰 검색"
                />
                <kbd className="hidden rounded-sm border border-border bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
                  ⌘K
                </kbd>
              </label>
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
            <div className="grid gap-3 rounded-lg border-0 bg-background/35 p-3 elevation-1">
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  기본 입력
                </span>
                <Input placeholder="값을 입력하세요" />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  비활성 입력
                </span>
                <Input placeholder="승인 후 입력할 수 있습니다" disabled />
              </label>
              <label className="grid gap-1.5">
                <span className="flex items-center gap-1.5 text-xs font-medium text-destructive">
                  <AlertCircle className="size-3.5" />
                  오류 입력
                </span>
                <Input placeholder="예: TUK-000" aria-invalid />
                <span className="text-xs leading-5 text-muted-foreground">
                  상태 설명은 입력 바로 아래에 붙여 원인과 다음 행동을 놓치지
                  않게 합니다.
                </span>
              </label>
            </div>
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
              <div className="flex flex-wrap gap-2">
                {filterChips.map((chip) => (
                  <Button
                    key={chip.label}
                    type="button"
                    variant={chip.active ? "path" : "path-secondary"}
                    size="path-sm"
                  >
                    {chip.label}
                    <span className="font-mono text-[10px] opacity-70">
                      {chip.count}
                    </span>
                  </Button>
                ))}
              </div>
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
            <Badge className="rounded-md border border-primary/20 bg-primary/10 text-primary">
              13기
            </Badge>
            <Badge
              variant="outline"
              className="rounded-md border-border bg-muted/70 text-muted-foreground"
            >
              <FileText className="size-3" />
              세션
            </Badge>
            <Badge
              variant="outline"
              className="rounded-md border-secondary/30 bg-secondary/10 text-secondary"
            >
              <CheckCircle2 className="size-3" />
              자료 공개
            </Badge>
            <Badge
              variant="outline"
              className="rounded-md border-primary/20 bg-primary/5 text-primary"
            >
              Frontend
            </Badge>
            <Badge
              variant="outline"
              className="rounded-md border-secondary/25 bg-secondary/10 text-secondary"
            >
              Backend
            </Badge>
            <Badge
              variant="outline"
              className="rounded-md border-border bg-muted/70 font-mono text-[10px] text-muted-foreground"
            >
              React
            </Badge>
            <Badge className="rounded-md border border-secondary/25 bg-secondary/10 text-[10px] text-secondary">
              <Users className="size-3" />
              검수 완료
            </Badge>
          </div>
        </SpecimenFrame>
      </section>
    </>
  );
}
