import { ArrowRight, FileText } from "lucide-react";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { SectionHeader } from "../_components/section-header";
import { SemanticBadge } from "../_components/semantic-badge";

const sessionDate = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "medium",
}).format(new Date("2026-03-14T00:00:00+09:00"));

export function CardSpecimen() {
  return (
    <section>
      <SectionHeader title="Cards" id="cards" index="11" eyebrow="primitive" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="ds-surface border-0 elevation-1">
          <CardHeader>
            <CardTitle>세션 기록</CardTitle>
            <CardDescription>
              세션, 문서, 공지처럼 읽기 우선인 정보 카드입니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">일정</span>
                <span className="font-mono text-xs text-foreground">
                  {sessionDate}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">상태</span>
                <SemanticBadge tone="success">
                  공개됨
                </SemanticBadge>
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
            <Link
              href="/archive"
              className="link-animated inline-flex items-center gap-1.5 text-sm font-semibold text-primary focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              세션 자료 열기
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </CardFooter>
        </Card>

        <Card className="ds-surface border-0 elevation-1">
          <CardHeader>
            <CardTitle>프로젝트 산출물</CardTitle>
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
                  <SemanticBadge
                    key={item}
                    tone={item === "검수 중" ? "warning" : "technology"}
                  >
                    {item}
                  </SemanticBadge>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Link
              href="/projects"
              className="link-animated inline-flex items-center gap-1.5 text-sm font-semibold text-primary focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              데모 확인
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </CardFooter>
        </Card>

        <Card className="ds-surface border-0 elevation-1">
          <CardHeader>
            <CardTitle>자료 묶음</CardTitle>
            <CardDescription>
              추상 이미지를 채우는 대신 실제 파일과 공개 상태를 보여줍니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border border-y border-border">
              {[
                ["데모데이 발표자료.pdf", "12.4 MB · 공개"],
                ["프로젝트 회고.md", "최종 수정 2026.03.14"],
                ["GitHub 저장소", "main · 검수 완료"],
              ].map(([name, meta]) => (
                <div key={name} className="flex min-h-14 items-center gap-3 py-3">
                  <FileText className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{meta}</p>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
