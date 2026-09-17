import type { Metadata } from "next";
import { Suspense } from "react";

import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CalendarRange,
  Clock3,
  UserRound,
  UsersRound,
} from "lucide-react";

import { getAuthContext } from "@/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SessionSidebarEditor } from "@/components/session-sidebar-editor";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { StatusBadge, type StatusTone } from "@/components/ui/status-badge";
import { TextLink } from "@/components/ui/text-link";
import { Textarea } from "@/components/ui/textarea";
import { WikiEditor } from "@/components/wiki/wiki-editor";
import { cn } from "@/lib/utils";
import {
  canEditSession,
  type NotionSession,
} from "@/lib/notion";
import {
  getCachedSessionById,
  getCachedSessions,
  getCachedSessionTagOptions,
} from "@/lib/notion-cache";

import { SessionApplyButton } from "./session-apply-button";
import { deleteSession, updateSessionContent } from "./actions";
import styles from "./session-detail.module.css";

import { SEMESTER_OPTIONS as semesterOptions, STUDY_TIME_OPTIONS as studyTimeOptions, WEEKDAY_OPTIONS as weekdayOptions } from "@/lib/session-fields";

const EDIT_SESSION_FORM_ID = "edit-session-details-form";
const SCHEDULE_PATTERN = /^(월요일|화요일|수요일|목요일|금요일|토요일|일요일)\s+(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})$/;

export async function generateStaticParams() {
  try {
    return (await getCachedSessions()).slice(0, 1).map((session) => ({ id: session.id }));
  } catch (error) {
    console.error("[archive/generateStaticParams]", error);
    return [];
  }
}

type SessionDetailPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ edit?: string }>;
};

type SessionDetail = NonNullable<Awaited<ReturnType<typeof getCachedSessionById>>>;

export async function generateMetadata({
  params,
}: Pick<SessionDetailPageProps, "params">): Promise<Metadata> {
  const { id } = await params;
  const session = await getCachedSessionById(id);

  if (!session || session.status !== "공개") {
    return { title: "세션을 찾을 수 없음 | LIKELION TUK", robots: { index: false } };
  }

  return {
    title: `${session.title} | LIKELION TUK`,
    description: session.bullets[0] || `${session.title} 세션 안내`,
    alternates: { canonical: `/archive/${encodeURIComponent(id)}` },
  };
}

export default async function SessionDetailPage({
  params,
  searchParams,
}: SessionDetailPageProps) {
  const { id } = await params;
  const [session, sessions, availableTags] = await Promise.all([
    getCachedSessionById(id),
    getCachedSessions(),
    getCachedSessionTagOptions().catch((error) => {
      console.error("[archive/session:tag-options]", error);
      return [];
    }),
  ]);

  if (!session) return <SessionNotFound />;

  return (
    <Suspense
      fallback={session.status === "공개"
        ? (
            <SessionDetailContent
              session={session}
              sessions={sessions}
              availableTags={availableTags}
              canEdit={false}
              isAuthenticated={false}
              initialEditing={false}
            />
          )
        : <SessionDetailLoading />}
    >
      <PersonalizedSessionDetail
        session={session}
        sessions={sessions}
        availableTags={availableTags}
        searchParams={searchParams}
      />
    </Suspense>
  );
}

async function PersonalizedSessionDetail({
  session,
  sessions,
  availableTags,
  searchParams,
}: {
  session: SessionDetail;
  sessions: NotionSession[];
  availableTags: string[];
  searchParams: SessionDetailPageProps["searchParams"];
}) {
  const [{ edit }, { session: login, member }] = await Promise.all([
    searchParams,
    getAuthContext(),
  ]);
  const canEdit = canEditSession(member, session);

  if (session.status !== "공개" && !canEdit) return <SessionNotFound />;

  return (
    <SessionDetailContent
      session={session}
      sessions={sessions}
      availableTags={availableTags}
      canEdit={canEdit}
      isAuthenticated={Boolean(login?.user)}
      editorName={canEdit ? member?.name : undefined}
      initialEditing={edit === "1"}
    />
  );
}

function SessionDetailContent({
  session,
  sessions,
  availableTags,
  canEdit,
  isAuthenticated,
  editorName,
  initialEditing,
}: {
  session: SessionDetail;
  sessions: NotionSession[];
  availableTags: string[];
  canEdit: boolean;
  isAuthenticated: boolean;
  editorName?: string;
  initialEditing: boolean;
}) {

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
  const cycleOptions = [...new Set([session.cycle, ...sessions.map((item) => item.cycle)])]
    .filter(Boolean);
  const cycleSemesterOptions = cycleOptions.flatMap((cycle) =>
    semesterOptions.map((semester) => ({
      value: `${cycle}|${semester}`,
      label: `${cycle} · ${semester}`,
    })),
  );
  const tagOptions = [...new Set([...availableTags, ...sessions.flatMap((item) => item.tags)])]
    .sort((a, b) => a.localeCompare(b, "ko"));
  const scheduleParts = session.schedule.match(SCHEDULE_PATTERN);
  const initialScheduleDay = scheduleParts?.[1] ?? weekdayOptions[0];
  const initialScheduleStartTime = scheduleParts?.[2] ?? "19:00";
  const initialScheduleEndTime = scheduleParts?.[3] ?? "20:00";

  return (
    <div
      data-surface="sheet"
      className={cn(styles.page, "min-h-screen bg-[linear-gradient(to_bottom,var(--background)_0%,var(--background)_8rem,var(--muted)_16rem,var(--muted)_calc(100%_-_12rem),var(--background)_100%)] pb-[var(--sys-section-space)] pt-20 text-foreground")}
    >
      <div className="mx-auto w-full max-w-[var(--sys-container-max)] px-[var(--sys-gutter)]">
        <TextLink href="/archive" emphasis="muted">
          <ArrowLeft aria-hidden="true" />
          아카이브 목록
        </TextLink>

        <div className={cn(styles.layout, "mt-5 grid min-w-0 items-start gap-8 [&_[data-session-editor]]:hidden [&:has([data-wiki-editor-state=editing])_[data-session-editor]]:block [&:has([data-wiki-editor-state=editing])_[data-session-static]]:hidden lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-10")}>
          <h1 data-session-static className={styles.mobileTitle}>{session.title}</h1>
          <article
            data-surface="sheet"
            className="order-last min-w-0 border border-border bg-background text-foreground lg:order-first"
          >
            <section className={cn(styles.articleBody, "p-6 sm:p-10 xl:px-12 xl:pb-12 xl:pt-10")}>
              <WikiEditor
                pageId={session.id}
                initialMarkdown={session.markdown.replace(/^# .+\r?\n+/, "")}
                canEdit={canEdit}
                isAuthenticated={isAuthenticated}
                editorName={editorName}
                initialEditing={initialEditing}
                publishable={session.status !== "공개"}
                showEditHint={false}
                editorFormId={EDIT_SESSION_FORM_ID}
                visualEditing
                textareaPlaceholder="세션 내용을 작성하세요..."
                saveAction={updateSessionContent.bind(null, session.id)}
                deleteAction={deleteSession.bind(null, session.id)}
                deleteRedirect="/archive"
                editorHeader={(
                  <header className={cn(styles.articleHeader, "mb-6 mt-4 border-b border-border pb-5 sm:mb-8 sm:pb-6")}>
                    <h1 className="max-w-5xl text-balance [font-family:var(--font-display)] [font-size:clamp(1.75rem,2.25vw,2.25rem)] font-semibold [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]">
                      {session.title}
                    </h1>
                  </header>
                )}
                editorHeaderFields={(
                  <FieldGroup className="gap-4">
                    <Field>
                      <FieldLabel htmlFor="edit-session-title" className="sr-only">
                        세션명
                      </FieldLabel>
                      <input
                        id="edit-session-title"
                        name="title"
                        defaultValue={session.title}
                        maxLength={100}
                        aria-label="세션명"
                        className="block w-full max-w-5xl bg-transparent p-0 text-foreground outline-none [font-family:var(--font-display)] [font-size:clamp(1.75rem,2.25vw,2.25rem)] font-semibold [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]"
                        required
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="edit-session-summary" className="sr-only">한 줄 소개</FieldLabel>
                      <Textarea
                        id="edit-session-summary"
                        name="summary"
                        defaultValue={session.bullets[0] ?? ""}
                        placeholder="한 줄 소개를 작성해보세요."
                        className="placeholder:text-muted-foreground/60"
                        maxLength={300}
                        rows={3}
                      />
                    </Field>
                  </FieldGroup>
                )}
              />
            </section>
          </article>

          <aside
            className={cn(styles.information, "order-first min-w-0 border border-border bg-background p-6 lg:order-last")}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border pb-2">
              <h2 className="text-base font-semibold">
                세션 정보
              </h2>
              <StatusBadge
                tone={applyTone}
                className="h-auto rounded-none border-0 bg-transparent p-0"
              >
                {applyLabel}
              </StatusBadge>
            </div>

            <dl className="mt-6 flex flex-col gap-5 [font-size:var(--sys-type-body-size)]">
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                <dt className="flex items-center gap-2 [font-size:var(--sys-type-meta-size)] text-muted-foreground">
                  <UserRound className="size-3.5 shrink-0" aria-hidden="true" />
                  담당 팀장
                </dt>
                <dd className="[font-weight:var(--sys-type-ui-weight)]">{session.mentor}</dd>
              </div>
            </dl>

            <div data-session-editor className="mt-5">
              <SessionSidebarEditor
                formId={EDIT_SESSION_FORM_ID}
                cycleSemesterOptions={cycleSemesterOptions}
                studyTimeOptions={studyTimeOptions}
                tagOptions={tagOptions}
                initialCycleSemester={`${session.cycle}|${session.semester}`}
                initialScheduleDay={initialScheduleDay}
                initialScheduleStartTime={initialScheduleStartTime}
                initialScheduleEndTime={initialScheduleEndTime}
                initialStudyTime={session.studyTime || studyTimeOptions[0]}
                initialCapacity={session.capacity}
                initialTags={session.tags}
              />
            </div>

            <div data-session-static>
              <dl className="mt-5 flex flex-col gap-5 [font-size:var(--sys-type-body-size)]">
                <div className="grid grid-cols-[6rem_1fr] gap-3">
                  <dt className="flex items-center gap-2 [font-size:var(--sys-type-meta-size)] text-muted-foreground">
                    <CalendarRange className="size-3.5 shrink-0" aria-hidden="true" />
                    진행 기수
                  </dt>
                  <dd className="[font-weight:var(--sys-type-ui-weight)]">{session.year}년 {session.semester}</dd>
                </div>
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                <dt className="flex items-center gap-2 [font-size:var(--sys-type-meta-size)] text-muted-foreground">
                  <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
                  세션 일정
                </dt>
                <dd className="[font-weight:var(--sys-type-ui-weight)]">{session.schedule}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                <dt className="flex items-center gap-2 [font-size:var(--sys-type-meta-size)] text-muted-foreground">
                  <Clock3 className="size-3.5 shrink-0" aria-hidden="true" />
                  학습 시간
                </dt>
                <dd className="flex items-center gap-3 [font-weight:var(--sys-type-ui-weight)]">
                  <span
                    role="img"
                    aria-label={`${session.studyTime || "미정"}, 5단계 중 ${session.studyTimeLevel}단계`}
                    className="flex w-20 gap-1"
                  >
                    {Array.from({ length: 5 }).map((_, step) => (
                      <span
                        key={step}
                        className={cn(
                          "h-0.5 flex-1",
                          step < session.studyTimeLevel ? "bg-primary" : "bg-border",
                        )}
                      />
                    ))}
                  </span>
                  <span className="text-muted-foreground">
                    {session.studyTime || "미정"}
                  </span>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-3">
                <dt className="flex items-center gap-2 [font-size:var(--sys-type-meta-size)] text-muted-foreground">
                  <UsersRound className="size-3.5 shrink-0" aria-hidden="true" />
                  정원
                </dt>
                <dd className="[font-weight:var(--sys-type-ui-weight)]">{session.capacity ? `${session.capacity}명` : "미정"}</dd>
              </div>
              </dl>

              <div className="mt-5">
                <div className="flex flex-wrap gap-2">
                  {session.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <div data-session-static>
              <Separator className="my-6" />

              {session.applyStatus === "open" ? (
                <SessionApplyButton sessionId={session.id} />
              ) : (
                <Button type="button" variant="secondary" disabled className="w-full">
                  {session.applyStatus === "ready" ? "신청 오픈 대기 중" : "신청이 마감되었습니다"}
                </Button>
              )}

              {session.applyPeriod && (
                <p className="mt-3 text-center [font-size:var(--sys-type-meta-size)] text-muted-foreground">
                  신청 기간: {session.applyPeriod}
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function SessionNotFound() {
  return (
    <div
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
    </div>
  );
}

function SessionDetailLoading() {
  return (
    <div
      data-surface="sheet"
      className={cn(styles.page, "min-h-screen bg-[linear-gradient(to_bottom,var(--background)_0%,var(--background)_8rem,var(--muted)_16rem,var(--muted)_calc(100%_-_12rem),var(--background)_100%)] pb-[var(--sys-section-space)] pt-20 text-foreground")}
    >
      <div className="mx-auto grid w-full max-w-[var(--sys-container-max)] animate-pulse gap-8 px-[var(--sys-gutter)] lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-10">
        <div className="min-h-[36rem] border border-border bg-background" />
        <div className="h-96 border border-border bg-background" />
      </div>
    </div>
  );
}
