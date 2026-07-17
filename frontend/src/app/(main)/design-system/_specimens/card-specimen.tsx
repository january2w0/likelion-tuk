import { ArrowRight, ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { SectionHeader } from "../_components/section-header";

export function CardSpecimen() {
  return (
    <section>
      <SectionHeader title="Cards" id="cards" index="11" eyebrow="primitive" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="ds-surface border-0 elevation-1">
          <CardHeader>
            <CardTitle>Session Record</CardTitle>
            <CardDescription>
              세션, 문서, 공지처럼 읽기 우선인 정보 카드입니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">일정</span>
                <span className="font-mono text-xs text-foreground">
                  2026.03.14
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">상태</span>
                <Badge
                  variant="outline"
                  className="rounded-md border-secondary/30 bg-secondary/70 text-[10px] text-secondary-foreground dark:border-secondary/25 dark:bg-secondary/10 dark:text-secondary"
                >
                  공개됨
                </Badge>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">자료</span>
                <span className="font-mono text-xs text-primary">
                  slides + repo
                </span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <a
              href="#"
              className="link-animated inline-flex items-center gap-1.5 text-sm font-semibold text-primary focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              세션 자료 열기
              <ArrowRight className="size-4" />
            </a>
          </CardFooter>
        </Card>

        <Card className="ds-surface card-interactive border-0 elevation-1">
          <CardHeader>
            <CardTitle>Project Artifact</CardTitle>
            <CardDescription>
              프로젝트 목록에서 비교와 선택을 돕는 카드입니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Campus Map Builder
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  13기 프론트엔드 · 지도 기반 편의시설 탐색
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["React", "Map API", "검수 중"].map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="rounded-md border-border bg-muted/70 text-[10px] text-muted-foreground"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <a
              href="#"
              className="link-animated inline-flex items-center gap-1.5 text-sm font-semibold text-primary focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              데모 확인
              <ExternalLink className="size-4" />
            </a>
          </CardFooter>
        </Card>

        <Card className="ds-surface border-0 elevation-1">
          <CardHeader>
            <CardTitle>Artifact Preview</CardTitle>
            <CardDescription>
              mesh fallback보다 실제 결과물 구조가 먼저 보이는 미디어
              프레임입니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-[16/10] overflow-hidden rounded-lg border border-border bg-muted/60 p-4">
              <div className="grid h-full grid-rows-[auto_1fr] gap-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="font-mono text-[10px] text-muted-foreground">
                    preview.app
                  </span>
                  <span className="rounded-sm bg-secondary/70 px-1.5 py-0.5 font-mono text-[9px] text-secondary-foreground dark:bg-secondary/10 dark:text-secondary">
                    live
                  </span>
                </div>
                <div className="grid gap-2">
                  <div className="h-2 w-28 rounded-full bg-primary/18" />
                  <div className="grid grid-cols-[1fr_72px] gap-2">
                    <div className="rounded-md border border-border bg-card p-2">
                      <div className="h-2 w-20 rounded-full bg-primary/35" />
                      <div className="mt-2 h-2 w-28 rounded-full bg-muted-foreground/20" />
                      <div className="mt-3 grid grid-cols-3 gap-1.5">
                        <span className="h-8 rounded bg-primary/12" />
                        <span className="h-8 rounded bg-chart-3/18" />
                        <span className="h-8 rounded bg-muted-foreground/10" />
                      </div>
                    </div>
                    <div className="rounded-md border border-border bg-secondary/40 dark:bg-secondary/15 p-2">
                      <div className="h-2 w-9 rounded-full bg-muted-foreground/18" />
                      <div className="mt-2 h-8 rounded bg-primary/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
