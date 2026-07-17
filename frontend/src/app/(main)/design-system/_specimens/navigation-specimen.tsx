import { FileText, FolderOpen, Search, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { ComponentGrid } from "../_components/component-grid"
import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"
import { componentCatalog } from "../_data/component-catalog"

export function NavigationSpecimen() {
  return (
    <section>
      <SectionHeader title="Navigation" id="navigation" index="12" eyebrow="primitive" />
      <div className="grid gap-6">
        <SpecimenFrame title="Route Header" description="목록형 페이지의 상단은 정체성보다 탐색 범위, 필터, 결과 상태를 먼저 보여줍니다." tokens={["breadcrumb", "search", "result state"]}>
          <div className="rounded-lg bg-card p-5 elevation-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <a href="#" className="inline-flex items-center gap-1 rounded transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50">
                <FolderOpen className="size-3.5" />
                홈
              </a>
              <span>/</span>
              <span className="text-foreground">프로젝트</span>
              <Badge variant="outline" className="ml-auto rounded-md border-secondary/30 bg-secondary/70 text-[10px] text-secondary-foreground dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary">
                공개 18
              </Badge>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_320px] lg:items-end">
              <div>
                <h3 className="text-2xl font-semibold text-foreground">프로젝트 산출물</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  기수, 트랙, 검수 상태로 결과를 좁히고 실제 배포 링크와 저장소를 확인합니다.
                </p>
              </div>
              <label className="flex h-10 items-center gap-2 rounded-md border border-border bg-input/80 px-3 text-sm text-muted-foreground focus-within:border-primary/45">
                <Search className="size-4" />
                <span className="sr-only">프로젝트 검색</span>
                <input className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground/70" placeholder="프로젝트명, 팀, 기술 검색" />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {["전체", "13기", "프론트엔드", "검수 중"].map((item, index) => (
                <Button
                  key={item}
                  type="button"
                  variant={index === 0 ? "path" : "path-secondary"}
                  size="path-sm"
                >
                  {item}
                </Button>
              ))}
              <span className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5 text-secondary" />
                8개 결과
              </span>
            </div>
          </div>
        </SpecimenFrame>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <SpecimenFrame title="Primitive Inventory" description="Core에 남기는 기본 컴포넌트만 나열합니다. 후보/실험 패턴은 Lab에서 따로 검수합니다.">
            <ComponentGrid items={componentCatalog} label="Primitive" />
          </SpecimenFrame>
          <SpecimenFrame title="Docs Navigation Rule" description="문서형 화면은 카드 쇼케이스가 아니라 찾기, 읽기, 복사, 검증 흐름이 먼저 보여야 합니다." tokens={["docs", "toc", "copy"]}>
            <div className="grid gap-3 text-sm">
              {[
                ["Search", "문서명, 세션명, 코드 예제를 바로 찾는다."],
                ["Index", "좌측 또는 상단 목차가 현재 위치를 유지한다."],
                ["State", "권한 없음, 복사 완료, 저장 중 상태가 화면에 남는다."],
              ].map(([label, detail]) => (
                <div key={label} className="grid grid-cols-[84px_1fr] gap-3 border-b border-border pb-3 last:border-b-0 last:pb-0">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-primary">
                    <FileText className="size-3" />
                    {label}
                  </span>
                  <span className="text-muted-foreground">{detail}</span>
                </div>
              ))}
            </div>
          </SpecimenFrame>
        </div>
      </div>
    </section>
  )
}

