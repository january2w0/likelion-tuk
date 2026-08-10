import { Suspense } from "react";
import {
  ArrowLeft,
  BookOpen,
} from "lucide-react";

import { auth } from "@/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { StatusBadge, type StatusTone } from "@/components/ui/status-badge";
import { TextLink } from "@/components/ui/text-link";
import { Textarea } from "@/components/ui/textarea";
import { WikiEditor } from "@/components/wiki/wiki-editor";
import { cn } from "@/lib/utils";
import {
  canEditSession,
  getMemberByEmail,
} from "@/lib/notion";
import { getCachedSessionById, getCachedSessions } from "@/lib/notion-cache";

import { SessionApplyButton } from "./session-apply-button";
import { deleteSession, updateSessionContent } from "./actions";

const semesterOptions = ["1학기", "2학기"];
const studyTimeOptions = [
  "주 1시간 미만",
  "주 1~2시간",
  "주 2~3시간",
  "주 3~4시간",
  "주 4시간 이상",
];
const studyTimeItems = Object.fromEntries(
  studyTimeOptions.map((value) => [value, value]),
);

export async function generateStaticParams() {
  try {
    return (await getCachedSessions()).map((session) => ({ id: session.id }));
  } catch (error) {
    console.error("[archive/generateStaticParams]", error);
    return [];
  }
}

type SessionDetailPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ edit?: string }>;
};

export default function SessionDetailPage(props: SessionDetailPageProps) {
  return (
    <Suspense fallback={<main data-surface="sheet" className="min-h-screen bg-background" />}>
      <SessionDetailPageContent {...props} />
    </Suspense>
  );
}

async function SessionDetailPageContent({
  params,
  searchParams,
}: SessionDetailPageProps) {
  const { id } = await params;
  const [{ edit }, session, login, sessions] = await Promise.all([
    searchParams,
    getCachedSessionById(id),
    auth(),
    getCachedSessions(),
  ]);
  const email = login?.user?.email;
  const member = email ? await getMemberByEmail(email).catch(() => null) : null;
  const canEdit = Boolean(session && canEditSession(member, session));

  if (!session || (session.status !== "공개" && !canEdit)) {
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
  const cycleOptions = [...new Set([session.cycle, ...sessions.map((item) => item.cycle)])]
    .filter(Boolean);
  const cycleSemesterOptions = cycleOptions.flatMap((cycle) =>
    semesterOptions.map((semester) => ({
      value: `${cycle}|${semester}`,
      label: `${cycle} · ${semester}`,
    })),
  );
  const cycleSemesterItems = Object.fromEntries(
    cycleSemesterOptions.map((option) => [option.value, option.label]),
  );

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
              {session.status !== "공개" ? (
                <StatusBadge tone="neutral">{session.status}</StatusBadge>
              ) : null}
            </div>
            <h1 className="max-w-5xl text-balance [font-family:var(--font-display)] [font-size:clamp(1.75rem,2.25vw,2.25rem)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]">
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
              <WikiEditor
                pageId={session.id}
                initialMarkdown={session.markdown.replace(/^# .+\r?\n+/, "")}
                canEdit={canEdit}
                isAuthenticated={Boolean(login?.user)}
                editorName={canEdit ? member?.name : undefined}
                initialEditing={edit === "1"}
                publishable={session.status !== "공개"}
                showEditHint={false}
                textareaPlaceholder="세션 내용을 작성하세요..."
                saveAction={updateSessionContent.bind(null, session.id)}
                deleteAction={deleteSession.bind(null, session.id)}
                deleteRedirect="/archive"
                editorFields={(
                  <FieldGroup className="gap-4">
                    <Field>
                      <FieldLabel htmlFor="edit-session-title">세션명</FieldLabel>
                      <Input
                        id="edit-session-title"
                        name="title"
                        defaultValue={session.title}
                        maxLength={100}
                        required
                      />
                    </Field>

                    <FieldGroup className="grid gap-4 sm:grid-cols-2">
                      <Field>
                        <FieldLabel htmlFor="edit-session-cycle">운영 기수</FieldLabel>
                        <Select
                          name="cycleSemester"
                          defaultValue={`${session.cycle}|${session.semester}`}
                          items={cycleSemesterItems}
                          required
                        >
                          <SelectTrigger id="edit-session-cycle" className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent data-surface="sheet" align="start">
                            <SelectGroup>
                              {cycleSemesterOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="edit-session-schedule">세션 일정</FieldLabel>
                        <Input
                          id="edit-session-schedule"
                          name="schedule"
                          defaultValue={session.schedule}
                          maxLength={100}
                          required
                        />
                      </Field>
                    </FieldGroup>

                    <FieldGroup className="grid gap-4 sm:grid-cols-2">
                      <Field>
                        <FieldLabel htmlFor="edit-session-study-time">학습 시간</FieldLabel>
                        <Select
                          name="studyTime"
                          defaultValue={session.studyTime || studyTimeOptions[0]}
                          items={studyTimeItems}
                          required
                        >
                          <SelectTrigger id="edit-session-study-time" className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent data-surface="sheet" align="start">
                            <SelectGroup>
                              {studyTimeOptions.map((option) => (
                                <SelectItem key={option} value={option}>{option}</SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="edit-session-capacity">정원</FieldLabel>
                        <Input
                          id="edit-session-capacity"
                          name="capacity"
                          type="number"
                          defaultValue={session.capacity}
                          min={0}
                          max={100}
                          required
                        />
                      </Field>
                    </FieldGroup>

                    <Field>
                      <FieldLabel htmlFor="edit-session-tags">분야</FieldLabel>
                      <Input
                        id="edit-session-tags"
                        name="tags"
                        defaultValue={session.tags.join(", ")}
                        maxLength={300}
                        required
                      />
                      <FieldDescription>여러 분야는 쉼표로 구분합니다.</FieldDescription>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="edit-session-summary">목록 요약</FieldLabel>
                      <Textarea
                        id="edit-session-summary"
                        name="summary"
                        defaultValue={session.bullets[0] ?? ""}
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
                <dt className="text-muted-foreground">담당 팀장</dt>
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
                <dt className="text-muted-foreground">학습 시간</dt>
                <dd className="flex items-center gap-3">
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
                <dt className="text-muted-foreground">정원</dt>
                <dd>{session.capacity ? `${session.capacity}명` : "미정"}</dd>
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
          </aside>
        </div>
      </div>
    </main>
  );
}

