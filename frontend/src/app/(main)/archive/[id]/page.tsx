import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { StatusBadge, type StatusTone } from "@/components/ui/status-badge";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";
import { sessions } from "@/lib/sessions-data";

type SessionDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function SessionDetailPage({
  params,
}: SessionDetailPageProps) {
  const { id } = await params;
  const session = sessions.find((item) => item.id === Number(id));

  if (!session) {
    return (
      <main
        data-surface="sheet"
        className="flex min-h-screen items-center justify-center bg-background px-[var(--sys-gutter)] py-28 text-foreground"
      >
        <Empty className="max-w-lg border border-border bg-muted">
          <EmptyHeader>
            <EmptyMedia variant="icon" tone="neutral">
              <BookOpen aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>세션을 찾을 수 없습니다</EmptyTitle>
            <EmptyDescription>
              존재하지 않거나 삭제된 세션 번호입니다.
            </EmptyDescription>
          </EmptyHeader>
          <TextLink href="/archive">
            <ArrowLeft aria-hidden="true" />
            목록으로 돌아가기
          </TextLink>
        </Empty>
      </main>
    );
  }

  const applyTone: StatusTone =
    session.applyStatus === "open"
      ? "positive"
      : session.applyStatus === "ready"
        ? "warning"
        : "neutral";
  const applyLabel =
    session.applyStatus === "open"
      ? "신청 가능"
      : session.applyStatus === "ready"
        ? "오픈 대기"
        : "신청 마감";

  return (
    <main
      data-surface="sheet"
      className="min-h-screen bg-background pb-[var(--sys-section-space)] pt-20 text-foreground"
    >
      <div className="mx-auto w-full max-w-[var(--sys-container-max)] px-[var(--sys-gutter)]">
        <TextLink href="/archive" emphasis="muted" className="mb-8">
          <ArrowLeft aria-hidden="true" />
          아카이브 목록
        </TextLink>

        <header className="border-b border-border pb-10 sm:pb-12">
          <div className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{session.tags[0]}</Badge>
              <Badge variant="neutral">
                {session.year} · {session.semester}
              </Badge>
            </div>
            <h1 className="max-w-5xl text-balance [font-size:var(--sys-type-section-size)] [font-weight:var(--sys-type-section-weight)] [line-height:var(--sys-type-section-leading)] [letter-spacing:var(--sys-type-section-tracking)]">
              {session.title}
            </h1>
          </div>
        </header>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] xl:gap-12">
          <article
            data-surface="sheet"
            className="order-last border border-border bg-background text-foreground lg:order-first"
          >
            <section className="p-6 sm:p-10 xl:p-12">
              <h2 className="max-w-3xl [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [line-height:var(--sys-type-title-leading)] [letter-spacing:var(--sys-type-title-tracking)]">
                세션 소개
              </h2>
              <p className="mt-6 max-w-[var(--sys-reading-max)] text-pretty [font-size:var(--sys-type-body-lg-size)] [line-height:var(--sys-type-body-lg-leading)] text-muted-foreground">
                {session.description}
              </p>

              <div className="mt-10 border-y border-border bg-muted p-5 sm:p-6">
                <h3 className="[font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)]">
                  이런 분들께 추천합니다
                </h3>
                <ul className="mt-5 flex flex-col gap-3 [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                  {session.targetAudience.map((target) => (
                    <li key={target} className="grid grid-cols-[0.5rem_1fr] gap-2">
                      <span aria-hidden="true" className="text-primary">·</span>
                      <span>{target}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <Separator />

            <section className="p-6 sm:p-10 xl:p-12">
              <h2 className="max-w-3xl [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [line-height:var(--sys-type-title-leading)] [letter-spacing:var(--sys-type-title-tracking)]">
                커리큘럼
              </h2>

              <div className="mt-8 border-t border-border">
                {session.detailedPlan.map((plan) => (
                  <section
                    key={plan.week}
                    className="grid gap-3 border-b border-border py-6 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-6"
                  >
                    <p className="font-mono [font-size:var(--sys-type-meta-size)] text-primary">
                      {plan.week}
                    </p>
                    <div>
                      <h3 className="[font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)]">
                        {plan.title}
                      </h3>
                      {plan.description && (
                        <p className="mt-2 max-w-[var(--sys-reading-max)] [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                          {plan.description}
                        </p>
                      )}
                    </div>
                  </section>
                ))}
              </div>
            </section>
          </article>

          <aside
            className="order-first border border-border bg-muted p-6 lg:order-last lg:sticky lg:top-20"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="[font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)]">
                세션 정보
              </p>
              <StatusBadge tone={applyTone}>{applyLabel}</StatusBadge>
            </div>

            <Separator className="my-6" />

            <dl className="flex flex-col gap-5 [font-size:var(--sys-type-body-size)]">
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                <dt className="text-muted-foreground">담당 멘토</dt>
                <dd>{session.mentor}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                <dt className="text-muted-foreground">진행 기수</dt>
                <dd>{session.year}년 {session.semester}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                <dt className="text-muted-foreground">세션 일정</dt>
                <dd>{session.schedule}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                <dt className="text-muted-foreground">난이도</dt>
                <dd className="flex items-center gap-3">
                  <span
                    role="img"
                    aria-label={`${session.difficultyText}, 5단계 중 ${session.difficulty}단계`}
                    className="flex w-20 gap-1"
                  >
                    {Array.from({ length: 5 }).map((_, step) => (
                      <span
                        key={step}
                        className={cn(
                          "h-0.5 flex-1",
                          step < session.difficulty ? "bg-primary" : "bg-border",
                        )}
                      />
                    ))}
                  </span>
                  <span className="text-muted-foreground">
                    {session.difficultyText}
                  </span>
                </dd>
              </div>
            </dl>

            <Separator className="my-6" />

            <div>
              <p className="mb-3 [font-size:var(--sys-type-meta-size)] [font-weight:var(--sys-type-meta-weight)] text-muted-foreground">
                분야
              </p>
              <div className="flex flex-wrap gap-2">
                {session.tags.map((tag) => (
                  <Badge key={tag} variant="neutral">{tag}</Badge>
                ))}
              </div>
            </div>

            <Separator className="my-6" />

            {session.applyStatus === "open" ? (
              <Button
                nativeButton={false}
                render={
                  <a
                    href={session.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                className="w-full"
              >
                세션 신청하기
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </Button>
            ) : (
              <Button type="button" variant="secondary" disabled className="w-full">
                {session.applyStatus === "ready" ? "신청 오픈 대기 중" : "신청이 마감되었습니다"}
              </Button>
            )}

            {session.applyStatus !== "closed" && session.applyDeadline && (
              <p className="mt-3 text-center [font-size:var(--sys-type-meta-size)] text-muted-foreground">
                신청 마감: {session.applyDeadline}
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

