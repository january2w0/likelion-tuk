import { ArrowRight, Download, Plus, Search, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

export function ButtonSpecimen() {
  return (
    <section>
      <SectionHeader title="Buttons" id="buttons" index="07" eyebrow="primitive" />
      <div className="grid gap-6 lg:grid-cols-2">
        <SpecimenFrame
          title="기본 버튼"
          description="버튼 변형, 아이콘 정렬, 비활성 상태, 포커스 처리를 하나의 간결한 리듬으로 맞춥니다."
          tokens={["variant", "size", "focus-visible"]}
        >
          <div className="rounded-lg border-0 bg-background/35 p-3 elevation-1">
            <div className="mb-3 flex items-center justify-between gap-3 border-b border-border/80 pb-3">
              <span className="font-mono text-[10px] uppercase text-muted-foreground">기본 변형</span>
              <span className="rounded-sm border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                36 / 32 / 40
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button>
                <Plus data-icon="inline-start" aria-hidden="true" />
                기본
              </Button>
              <Button variant="secondary">보조</Button>
              <Button variant="outline">외곽선</Button>
              <Button variant="ghost">고스트</Button>
              <Button variant="destructive">
                <Trash2 data-icon="inline-start" aria-hidden="true" />
                삭제
              </Button>
              <Button size="icon-sm" aria-label="검색">
                <Search aria-hidden="true" />
              </Button>
              <Button disabled>비활성</Button>
            </div>
            <div className="mt-3 grid gap-2 border-t border-border/70 pt-3 sm:grid-cols-[auto_auto_1fr] sm:items-center">
              <Button size="sm" variant="outline">
                작게
              </Button>
              <Button size="lg">
                큰 동작
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>
              <p className="text-xs leading-5 text-muted-foreground">
                채워진 버튼은 대표 행동에만 쓰고, 보조 행동은 어두운 캔버스 위에서 조용하게 유지합니다.
              </p>
            </div>
          </div>
        </SpecimenFrame>

        <SpecimenFrame
          title="경로 액션"
          description="경로 단위 CTA도 기본 버튼과 시각 리듬을 맞추되, 모든 행동이 강한 glow처럼 보이지 않게 제한합니다."
          tokens={["variant=path", "variant=path-secondary", "size=path", "size=path-sm"]}
        >
          <div className="grid gap-4">
            <div className="rounded-lg border-0 bg-muted/25 p-3 elevation-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button type="button" variant="path" size="path">
                  지원하기
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </Button>
                <Button type="button" variant="path-secondary" size="path">
                  가이드 내려받기
                  <Download data-icon="inline-start" aria-hidden="true" />
                </Button>
                <Button type="button" variant="path-secondary" size="path-sm">
                  작은 보조
                </Button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-background/30 p-3">
              <Button type="button" variant="path" size="path">
                선택됨
              </Button>
              <Button type="button" variant="path-secondary" size="path">
                기본
              </Button>
              <Button type="button" variant="path-secondary" size="path-sm">
                압축형
              </Button>
              <Button type="button" disabled aria-busy="true">
                <Spinner aria-label="저장 중" />
                저장 중…
              </Button>
            </div>
          </div>
        </SpecimenFrame>
      </div>
    </section>
  )
}

