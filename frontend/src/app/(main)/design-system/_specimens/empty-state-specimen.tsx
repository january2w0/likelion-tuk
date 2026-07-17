import { FolderOpen, RotateCcw, SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

import { SectionHeader } from "../_components/section-header";
import { SpecimenFrame } from "../_components/specimen-frame";

export function EmptyStateSpecimen() {
  return (
    <section>
      <SectionHeader
        title="Empty State"
        id="empty"
        index="14"
        eyebrow="primitive"
      />
      <div className="grid gap-6 md:grid-cols-2">
        <SpecimenFrame
          title="기본 빈 상태"
          description="빈 상태는 아이콘 하나, 이유 하나, 충분한 표면 대비만으로 차분하게 보여줍니다."
          tokens={["Empty", "EmptyMedia"]}
        >
          <Empty className="ds-surface rounded-lg border-0 bg-background/35 p-8 elevation-1">
            <EmptyHeader>
              <EmptyMedia
                variant="icon"
                className="size-11 border border-border bg-muted/60 text-muted-foreground/80"
              >
                <FolderOpen className="size-6" />
              </EmptyMedia>
              <EmptyTitle className="text-base font-semibold text-foreground">
                프로젝트가 없습니다
              </EmptyTitle>
              <EmptyDescription>
                해당 범위에 아직 표시할 항목이 없습니다.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </SpecimenFrame>
        <SpecimenFrame
          title="행동이 있는 빈 상태"
          description="사용자가 복구할 수 있는 상태라면 대표 행동 하나와 조용한 보조 행동 하나만 노출합니다."
          tokens={["EmptyContent", "Button"]}
        >
          <Empty className="ds-surface rounded-lg border-0 bg-background/35 p-8 elevation-1">
            <EmptyHeader>
              <EmptyMedia
                variant="icon"
                className="size-11 border border-primary/25 bg-primary/10 text-primary"
              >
                <SearchX className="size-6" />
              </EmptyMedia>
              <EmptyTitle className="text-base font-semibold text-foreground">
                검색 결과가 없습니다
              </EmptyTitle>
              <EmptyDescription>
                키워드를 줄이거나 선택한 필터를 초기화하세요.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center gap-2">
              <Button variant="secondary">
                <RotateCcw data-icon="inline-start" />
                필터 초기화
              </Button>
              <Button variant="outline">전체 보기</Button>
            </EmptyContent>
          </Empty>
        </SpecimenFrame>
      </div>
    </section>
  );
}
