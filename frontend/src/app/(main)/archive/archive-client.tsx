"use client";

import { type CSSProperties, type ElementType, useActionState, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SearchField } from "@/components/ui/search-field";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CapacityStepper } from "@/components/capacity-stepper";
import { TagMultiCombobox } from "@/components/tag-multi-combobox";
import { cn } from "@/lib/utils";
import type { NotionActivity, NotionSession } from "@/lib/notion";
import { createSessionDraft } from "./actions";

import { SEMESTER_OPTIONS, STUDY_TIME_OPTIONS, WEEKDAY_OPTIONS as weekdayOptions } from "@/lib/session-fields";

const semesterOptions = ["전체", ...SEMESTER_OPTIONS];
const studyTimeOptions = ["전체", ...STUDY_TIME_OPTIONS];
const semesterItems = Object.fromEntries(
  semesterOptions.map((value) => [value, value]),
);
const studyTimeItems = Object.fromEntries(
  studyTimeOptions.map((value) => [value, value]),
);
const sessionStudyTimeOptions = studyTimeOptions.slice(1);
const sessionStudyTimeItems = Object.fromEntries(
  sessionStudyTimeOptions.map((value) => [value, value]),
);
const weekdayItems = Object.fromEntries(
  weekdayOptions.map((value) => [value, value]),
);
const SESSION_PAGE_SIZE = 6;
const ACTIVITY_SCROLL_OFFSET_PX = 96;
const COMPACT_ACTIVITIES_QUERY = "(max-width: 1023px)";

function subscribeCompactActivities(onChange: () => void) {
  const query = window.matchMedia(COMPACT_ACTIVITIES_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const getCompactActivities = () => window.matchMedia(COMPACT_ACTIVITIES_QUERY).matches;
const getServerCompactActivities = () => false;

export function ArchiveClient({
  initialSessions,
  initialActivities,
  availableTags,
  currentMember,
}: {
  initialSessions: NotionSession[];
  initialActivities: NotionActivity[];
  availableTags: string[];
  currentMember: { name: string } | null;
}) {
  const yearOptions = ["전체", ...new Set(initialSessions.map((session) => session.year))];
  const yearItems = Object.fromEntries(yearOptions.map((value) => [value, value]));
  const [archiveType, setArchiveType] = useState("sessions");
  const [sessionQuery, setSessionQuery] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState("전체");
  const [selectedSemester, setSelectedSemester] = useState("전체");
  const [selectedStudyTime, setSelectedStudyTime] = useState("전체");
  const [selectedCreateTags, setSelectedCreateTags] = useState<string[]>([]);
  const [sessionPage, setSessionPage] = useState(1);
  const [selectedSemesterFilter, setSelectedSemesterFilter] = useState(initialActivities[0]?.yearSemester ?? "");
  const [selectedActivity, setSelectedActivity] = useState<NotionActivity | null>(null);
  const isCompactActivities = useSyncExternalStore(
    subscribeCompactActivities,
    getCompactActivities,
    getServerCompactActivities,
  );
  const ActivityPanel: ElementType = isCompactActivities ? TabsContent : "section";
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [createState, createAction, isCreating] = useActionState(createSessionDraft, { error: "" });

  useEffect(() => {
    if (!carouselApi) return;
    const updateImageIndex = () => setCurrentImageIndex(carouselApi.selectedScrollSnap());
    updateImageIndex();
    carouselApi.on("select", updateImageIndex);
    return () => {
      carouselApi.off("select", updateImageIndex);
    };
  }, [carouselApi]);

  const sourceSessions = initialSessions;
  const sourceActivities = initialActivities;
  const cycleOptions = [...new Set(sourceSessions.map((session) => session.cycle).filter(Boolean))];
  const cycleSemesterOptions = cycleOptions.flatMap((cycle) =>
    semesterOptions.slice(1).map((semester) => ({
      value: `${cycle}|${semester}`,
      label: `${cycle} · ${semester}`,
    })),
  );
  const cycleSemesterItems = Object.fromEntries(
    cycleSemesterOptions.map((option) => [option.value, option.label]),
  );
  const tagOptions = [
    ...new Set([...availableTags, ...sourceSessions.flatMap((session) => session.tags)]),
  ].sort((a, b) => a.localeCompare(b, "ko"));
  const semestersWithActivities = [...new Set(sourceActivities.map((activity) => activity.yearSemester))]
    .sort((a, b) => b.localeCompare(a));
  const normalizedQuery = sessionQuery.trim().toLocaleLowerCase("ko-KR");
  const filteredSessions = sourceSessions.filter((session) => {
    const matchesQuery =
      !normalizedQuery ||
      [session.title, session.schedule, ...session.tags, ...session.bullets]
        .join(" ")
        .toLocaleLowerCase("ko-KR")
        .includes(normalizedQuery);
    const matchesYear = selectedYear === "전체" || session.year === selectedYear;
    const matchesSemester =
      selectedSemester === "전체" || session.semester === selectedSemester;
    const matchesStudyTime =
      selectedStudyTime === "전체" || session.studyTime === selectedStudyTime;
    return matchesQuery && matchesYear && matchesSemester && matchesStudyTime;
  });
  const sessionPageCount = Math.max(
    1,
    Math.ceil(filteredSessions.length / SESSION_PAGE_SIZE),
  );
  const activeSessionPage = Math.min(sessionPage, sessionPageCount);
  const paginatedSessions = filteredSessions.slice(
    (activeSessionPage - 1) * SESSION_PAGE_SIZE,
    activeSessionPage * SESSION_PAGE_SIZE,
  );

  const goToSessionPage = (page: number) => {
    setSessionPage(Math.min(Math.max(page, 1), sessionPageCount));
    document.getElementById("session-results")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  const handleSemesterClick = (semester: string) => {
    const section = document.getElementById(`semester-${semester}`);
    if (!section) return;

    window.scrollTo({
      top:
        section.getBoundingClientRect().top +
        window.scrollY -
        ACTIVITY_SCROLL_OFFSET_PX,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const openActivity = (activity: NotionActivity) => {
    setSelectedActivity(activity);
    setCurrentImageIndex(0);
    setCarouselApi(undefined);
  };

  useEffect(() => {
    if (archiveType !== "activities" || isCompactActivities) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".semester-section"),
    );
    if (sections.length === 0) return;

    let animationFrameId: number | null = null;
    const updateSelectedSemester = () => {
      animationFrameId = null;
      const activeSection = sections.reduce((active, section) => {
        return section.getBoundingClientRect().top <= ACTIVITY_SCROLL_OFFSET_PX + 1
          ? section
          : active;
      }, sections[0]);
      const semester = activeSection.dataset.semester;
      if (semester) setSelectedSemesterFilter(semester);
    };
    const scheduleUpdate = () => {
      if (animationFrameId !== null) return;
      animationFrameId = window.requestAnimationFrame(updateSelectedSemester);
    };

    updateSelectedSemester();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [archiveType, isCompactActivities]);

  const selectedActivityImages = selectedActivity?.images ?? [];
  return (
    <div
      data-surface="sheet"
      className="min-h-screen overflow-x-clip bg-background pb-[var(--sys-section-space)] pt-[var(--sys-navigation-height)] text-foreground"
    >
      <div className="mx-auto w-full max-w-[var(--sys-container-max)] px-[var(--sys-gutter)]">
        <Tabs
          value={archiveType}
          onValueChange={setArchiveType}
          className="relative isolate w-full gap-0 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[linear-gradient(to_bottom,transparent_0%,transparent_8rem,var(--muted)_16rem,var(--muted)_calc(100%_-_12rem),transparent_100%)] before:content-['']"
        >
          <header className="grid gap-8 py-10 sm:py-12 max-md:gap-6 max-md:py-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-[var(--sys-reading-max)]">
              <h1 className="text-balance [font-family:var(--font-display)] [font-size:clamp(1.75rem,2.25vw,2.25rem)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)] max-md:break-keep max-md:[font-size:1.5rem] max-md:leading-[1.35]">
                배움과 활동의 순간을 <span className="text-primary">아카이브</span>에서
                둘러보세요
              </h1>
            </div>

            <TabsList
              aria-label="아카이브 유형"
              className="relative grid h-11 min-h-0 w-full grid-cols-2 gap-0 overflow-visible border border-border bg-transparent p-1 lg:w-72"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%_-_0.25rem)] border border-primary bg-[color-mix(in_oklab,var(--primary)_8%,transparent)] transition-transform duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] motion-reduce:transition-none",
                  archiveType === "activities" && "translate-x-full",
                )}
              />
              <TabsTrigger
                value="sessions"
                aria-label="세션 자료"
                style={{ borderWidth: 0, marginBottom: 0 }}
                className="relative z-10 h-full w-full flex-none justify-center bg-transparent px-3 text-center data-active:bg-transparent data-active:text-foreground"
              >
                세션 자료
              </TabsTrigger>
              <TabsTrigger
                value="activities"
                aria-label="활동 기록"
                style={{ borderWidth: 0, marginBottom: 0 }}
                className="relative z-10 h-full w-full flex-none justify-center bg-transparent px-3 text-center data-active:bg-transparent data-active:text-foreground"
              >
                활동 기록
              </TabsTrigger>
            </TabsList>
          </header>

          <TabsContent value="sessions" className="pt-6 sm:pt-8 max-md:pt-2">
            <div className="grid items-start gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] xl:gap-10">
              <aside
                aria-labelledby="session-filter-title"
                className="border border-border bg-background lg:sticky lg:top-24"
              >
                <div className="flex items-baseline gap-3 border-b border-border px-5 py-4 sm:px-6">
                  <h2
                    id="session-filter-title"
                    className="[font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)] [line-height:var(--sys-type-ui-leading)]"
                  >
                    세션 찾기
                  </h2>
                  <p
                    aria-live="polite"
                    className="ml-auto tabular-nums [font-size:var(--sys-type-meta-size)] text-primary"
                  >
                    {filteredSessions.length}개
                  </p>
                </div>

                <FieldGroup className="gap-4 p-5 sm:p-6 max-md:grid max-md:grid-cols-2 max-md:[&>div:first-child]:col-span-2 max-md:[&>div:last-child]:col-span-2">
                  <SearchField
                    label="세션 검색"
                    labelHidden
                    placeholder="제목, 태그 검색"
                    inputClassName="max-md:text-base"
                    value={sessionQuery}
                    onValueChange={(value) => {
                      setSessionQuery(value);
                      setSessionPage(1);
                    }}
                  />

                  <Field>
                    <FieldLabel htmlFor="archive-year">진행 연도</FieldLabel>
                    <Select
                      items={yearItems}
                      modal={false}
                      value={selectedYear}
                      onValueChange={(value: string | null) => {
                        if (!value) return;
                        setSelectedYear(value);
                        setSessionPage(1);
                      }}
                    >
                      <SelectTrigger
                        id="archive-year"
                        className="w-full"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent data-surface="sheet" align="start">
                        <SelectGroup>
                          {yearOptions.map((year) => (
                            <SelectItem key={year} value={year}>{year}</SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="archive-semester">진행 학기</FieldLabel>
                    <Select
                      items={semesterItems}
                      modal={false}
                      value={selectedSemester}
                      onValueChange={(value: string | null) => {
                        if (!value) return;
                        setSelectedSemester(value);
                        setSessionPage(1);
                      }}
                    >
                      <SelectTrigger
                        id="archive-semester"
                        className="w-full"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent data-surface="sheet" align="start">
                        <SelectGroup>
                          {semesterOptions.map((semester) => (
                            <SelectItem key={semester} value={semester}>
                              {semester}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="archive-study-time">학습 시간</FieldLabel>
                    <Select
                      items={studyTimeItems}
                      modal={false}
                      value={selectedStudyTime}
                      onValueChange={(value: string | null) => {
                        if (!value) return;
                        setSelectedStudyTime(value);
                        setSessionPage(1);
                      }}
                    >
                      <SelectTrigger
                        id="archive-study-time"
                        className="w-full"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent data-surface="sheet" align="start">
                        <SelectGroup>
                          {studyTimeOptions.map((studyTime) => (
                            <SelectItem key={studyTime} value={studyTime}>
                              {studyTime}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>

                </FieldGroup>

                <div className="border-t border-border bg-muted p-5 sm:p-6">
                  {currentMember ? (
                    <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                      <DialogTrigger render={<Button type="button" className="w-full" />}>
                        <BookOpen data-icon="inline-start" aria-hidden="true" />
                        세션 개설
                      </DialogTrigger>
                      <DialogContent data-surface="sheet" className="p-4 sm:max-w-lg sm:p-6">
                        <DialogHeader>
                          <DialogTitle>세션 초안 만들기</DialogTitle>
                          <DialogDescription>
                            기본 정보만 입력한 뒤 상세 페이지에서 내용을 작성합니다.
                          </DialogDescription>
                        </DialogHeader>

                        <form action={createAction} className="grid gap-5">
                          <FieldGroup className="gap-4">
                            <Field>
                              <FieldLabel htmlFor="create-session-title">세션명</FieldLabel>
                              <Input
                                id="create-session-title"
                                name="title"
                                placeholder="예: React 상태 관리 기초"
                                maxLength={100}
                                required
                              />
                            </Field>

                            <FieldGroup className="grid gap-4 sm:grid-cols-2">
                              <Field>
                                <FieldLabel htmlFor="create-session-cycle">운영 기수</FieldLabel>
                                <Select
                                  name="cycleSemester"
                                  defaultValue={cycleSemesterOptions[0]?.value}
                                  items={cycleSemesterItems}
                                  required
                                >
                                  <SelectTrigger id="create-session-cycle" className="w-full">
                                    <SelectValue placeholder="운영 기수 선택" />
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
                                <FieldLabel htmlFor="create-session-mentor">담당 멘토</FieldLabel>
                                <Input id="create-session-mentor" value={currentMember.name} disabled />
                              </Field>
                            </FieldGroup>

                            <FieldSet className="gap-3">
                              <FieldLegend variant="label" className="mb-2">세션 일정</FieldLegend>
                              <FieldGroup className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-1 gap-y-2 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-x-2">
                                <Field className="col-span-3 gap-1.5 sm:col-span-1">
                                  <FieldLabel htmlFor="create-session-schedule-day" className="sr-only">
                                    요일
                                  </FieldLabel>
                                  <Select
                                    name="scheduleDay"
                                    defaultValue={weekdayOptions[0]}
                                    items={weekdayItems}
                                    required
                                  >
                                    <SelectTrigger id="create-session-schedule-day" className="w-full">
                                      <SelectValue placeholder="요일" />
                                    </SelectTrigger>
                                    <SelectContent data-surface="sheet" align="start">
                                      <SelectGroup>
                                        {weekdayOptions.map((option) => (
                                          <SelectItem key={option} value={option}>{option}</SelectItem>
                                        ))}
                                      </SelectGroup>
                                    </SelectContent>
                                  </Select>
                                </Field>
                                <Field className="gap-1.5">
                                  <FieldLabel htmlFor="create-session-start-time" className="sr-only">
                                    시작 시간
                                  </FieldLabel>
                                  <Input
                                    id="create-session-start-time"
                                    name="scheduleStartTime"
                                    type="time"
                                    className="min-w-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:brightness-0"
                                    required
                                  />
                                </Field>
                                <span aria-hidden="true" className="text-center text-muted-foreground">
                                  –
                                </span>
                                <Field className="gap-1.5">
                                  <FieldLabel htmlFor="create-session-end-time" className="sr-only">
                                    종료 시간
                                  </FieldLabel>
                                  <Input
                                    id="create-session-end-time"
                                    name="scheduleEndTime"
                                    type="time"
                                    className="min-w-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:brightness-0"
                                    required
                                  />
                                </Field>
                              </FieldGroup>
                            </FieldSet>

                            <FieldGroup className="grid gap-4 sm:grid-cols-2">
                              <Field>
                                <FieldLabel htmlFor="create-session-study-time">학습 시간</FieldLabel>
                                <Select
                                  name="studyTime"
                                  defaultValue={sessionStudyTimeOptions[0]}
                                  items={sessionStudyTimeItems}
                                  required
                                >
                                  <SelectTrigger id="create-session-study-time" className="w-full">
                                    <SelectValue placeholder="학습 시간 선택" />
                                  </SelectTrigger>
                                  <SelectContent data-surface="sheet" align="start">
                                    <SelectGroup>
                                      {sessionStudyTimeOptions.map((option) => (
                                        <SelectItem key={option} value={option}>{option}</SelectItem>
                                      ))}
                                    </SelectGroup>
                                  </SelectContent>
                                </Select>
                              </Field>
                              <Field>
                                <FieldLabel htmlFor="create-session-capacity">정원</FieldLabel>
                                <CapacityStepper
                                  id="create-session-capacity"
                                  name="capacity"
                                />
                              </Field>
                            </FieldGroup>

                            <Field>
                              <FieldLabel htmlFor="create-session-tags">분야</FieldLabel>
                              <TagMultiCombobox
                                id="create-session-tags"
                                options={tagOptions}
                                value={selectedCreateTags}
                                onValueChange={setSelectedCreateTags}
                              />
                            </Field>
                          </FieldGroup>

                          {createState.error ? (
                            <p role="alert" className="text-sm text-destructive">{createState.error}</p>
                          ) : null}

                          <DialogFooter>
                            <DialogClose render={<Button type="button" variant="secondary" />}>
                              취소
                            </DialogClose>
                            <Button
                              type="submit"
                              disabled={
                                isCreating
                                || !cycleSemesterOptions.length
                                || !tagOptions.length
                                || !selectedCreateTags.length
                              }
                            >
                              {isCreating ? "만드는 중..." : "초안 만들기"}
                            </Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <Button
                      nativeButton={false}
                      render={<Link href="/login" />}
                      className="w-full"
                    >
                      <BookOpen data-icon="inline-start" aria-hidden="true" />
                      로그인 후 세션 개설
                    </Button>
                  )}
                </div>
              </aside>

              <div id="session-results" className="min-w-0 scroll-mt-24">
                {filteredSessions.length ? (
                  <>
                    <div className="flex flex-col gap-4">
                      {paginatedSessions.map((session) => {
                        const isInProgress = session.status !== "공개";
                        const introduction = session.bullets.length
                          ? `${session.bullets
                              .map((bullet) => bullet.replace(/[.!?]$/, ""))
                              .join(". ")}.`
                          : isInProgress
                            ? "상세 내용을 작성 중인 초안입니다."
                            : "세션 상세 내용을 확인해 보세요.";

                        const card = (
                          <article className="grid gap-6 p-5 sm:p-6 xl:grid-cols-[minmax(0,1fr)_minmax(16rem,0.56fr)] xl:gap-8">
                              <div className="min-w-0">
                                <div className="mb-4 flex flex-wrap gap-2">
                                  {isInProgress ? (
                                    <Badge variant="warning">작성 중</Badge>
                                  ) : session.status === "공개" ? (
                                    <Badge
                                      variant={
                                        session.applyStatus === "open"
                                          ? "positive"
                                          : session.applyStatus === "ready"
                                            ? "warning"
                                            : "neutral"
                                      }
                                      className={cn(
                                        session.applyStatus === "closed" &&
                                          "border-muted-foreground/30 bg-muted-foreground/10 text-muted-foreground",
                                      )}
                                    >
                                      {session.applyStatus === "open"
                                        ? "모집 중"
                                        : session.applyStatus === "ready"
                                          ? "모집 예정"
                                          : "모집 마감"}
                                    </Badge>
                                  ) : (
                                    <Badge variant="neutral">{session.status}</Badge>
                                  )}
                                  {session.tags.map((tag) => (
                                    <Badge key={tag} variant="secondary">{tag}</Badge>
                                  ))}
                                </div>
                                <h2 className="text-balance text-[28px] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)] [letter-spacing:var(--sys-type-heading-tracking)] group-hover:text-primary">
                                  {session.title}
                                </h2>
                                <p className="mt-4 max-w-[var(--sys-reading-max)] text-pretty [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                                  {introduction}
                                </p>
                              </div>

                              <div className="flex min-w-0 items-center rounded-[var(--sys-radius-workbench)] bg-muted p-4 transition-colors duration-[var(--sys-motion-fast)] group-hover:bg-accent sm:p-5">
                                <dl className="grid w-full grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-2 gap-y-4 [font-size:var(--sys-type-body-size)] leading-none">
                                  <dt className="[font-size:var(--sys-type-meta-size)] text-muted-foreground">팀장</dt>
                                  <dd>{session.mentor}</dd>
                                  <dt className="[font-size:var(--sys-type-meta-size)] text-muted-foreground">일정</dt>
                                  <dd>{session.schedule}</dd>
                                  <dt className="[font-size:var(--sys-type-meta-size)] text-muted-foreground">학습</dt>
                                  <dd className="flex min-w-0 items-center gap-3">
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
                                  <dt className="[font-size:var(--sys-type-meta-size)] text-muted-foreground">정원</dt>
                                  <dd>{session.capacity ? `${session.capacity}명` : "미정"}</dd>
                                </dl>
                              </div>
                          </article>
                        );

                        return (
                          <Link
                            key={session.id}
                            href={`/archive/${session.id}${session.status === "공개" ? "" : "?edit=1"}`}
                            aria-label={`${session.title} 세션 상세 보기`}
                            className={cn(
                              "group block border border-border bg-background transition-[background-color,border-color] duration-[var(--sys-motion-fast)] hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                              isInProgress && "border-dashed border-primary/60",
                            )}
                          >
                            {card}
                          </Link>
                        );
                      })}
                    </div>

                    {sessionPageCount > 1 && (
                      <div className="pt-8">
                        <Pagination aria-label="세션 목록 페이지">
                          <PaginationContent>
                            <PaginationItem>
                              <PaginationLink
                                href="#session-results"
                                size="default"
                                aria-label="이전 페이지"
                                aria-disabled={activeSessionPage === 1}
                                className={cn(
                                  "px-3",
                                  activeSessionPage === 1 && "pointer-events-none opacity-50",
                                )}
                                onClick={(event) => {
                                  event.preventDefault();
                                  goToSessionPage(activeSessionPage - 1);
                                }}
                              >
                                이전
                              </PaginationLink>
                            </PaginationItem>

                            {Array.from({ length: sessionPageCount }, (_, index) => {
                              const page = index + 1;
                              return (
                                <PaginationItem key={page}>
                                  <PaginationLink
                                    href="#session-results"
                                    isActive={activeSessionPage === page}
                                    aria-label={`${page}페이지`}
                                    onClick={(event) => {
                                      event.preventDefault();
                                      goToSessionPage(page);
                                    }}
                                  >
                                    {page}
                                  </PaginationLink>
                                </PaginationItem>
                              );
                            })}

                            <PaginationItem>
                              <PaginationLink
                                href="#session-results"
                                size="default"
                                aria-label="다음 페이지"
                                aria-disabled={activeSessionPage === sessionPageCount}
                                className={cn(
                                  "px-3",
                                  activeSessionPage === sessionPageCount && "pointer-events-none opacity-50",
                                )}
                                onClick={(event) => {
                                  event.preventDefault();
                                  goToSessionPage(activeSessionPage + 1);
                                }}
                              >
                                다음
                              </PaginationLink>
                            </PaginationItem>
                          </PaginationContent>
                        </Pagination>
                      </div>
                    )}
                  </>
                ) : (
                  <Empty className="bg-muted">
                    <EmptyHeader>
                      <EmptyMedia variant="icon" tone="neutral">
                        <BookOpen aria-hidden="true" />
                      </EmptyMedia>
                      <EmptyTitle>세션 자료가 없습니다</EmptyTitle>
                      <EmptyDescription>
                        검색어나 선택한 필터에 맞는 세션이 없습니다.
                      </EmptyDescription>
                    </EmptyHeader>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setSelectedYear("전체");
                        setSelectedSemester("전체");
                        setSelectedStudyTime("전체");
                      }}
                    >
                      전체 세션 보기
                    </Button>
                  </Empty>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="activities" className="pt-0">
            <Tabs
              value={selectedSemesterFilter}
              onValueChange={(value: string) => setSelectedSemesterFilter(value)}
              className="grid items-start gap-6 pt-8 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-10"
              style={
                {
                  "--activity-scroll-offset": `${ACTIVITY_SCROLL_OFFSET_PX}px`,
                } as CSSProperties
              }
            >
              <aside
                aria-label="활동 기록 기수"
                className="order-first min-w-0 lg:sticky lg:top-[var(--activity-scroll-offset)] lg:pr-4"
              >
                <TabsList aria-label="활동 기록 학기" className="w-full gap-0 border-0 lg:hidden">
                  {semestersWithActivities.map((semester) => (
                    <TabsTrigger
                      key={semester}
                      value={semester}
                      id={`semester-tab-${semester}`}
                      className="mb-0 h-11 data-active:text-primary"
                    >
                      {semester}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <div className="hidden lg:flex lg:flex-col lg:gap-1">
                  {semestersWithActivities.map((semester) => (
                    <Button
                      key={semester}
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-current={selectedSemesterFilter === semester ? "location" : undefined}
                      aria-controls={`semester-${semester}`}
                      onClick={() => handleSemesterClick(semester)}
                      className={cn(
                        "w-full flex-none justify-start rounded-none px-3 tabular-nums before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-transparent before:content-['']",
                        selectedSemesterFilter === semester && "text-primary before:bg-primary",
                      )}
                    >
                      {semester}
                    </Button>
                  ))}
                </div>
              </aside>

              <div className="min-w-0">
                {semestersWithActivities.length === 0 && (
                  <Empty className="bg-muted">
                    <EmptyHeader>
                      <EmptyTitle>활동 기록이 없습니다</EmptyTitle>
                      <EmptyDescription>
                        Notion 활동 기록 DB에 공개 항목을 등록해 주세요.
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                )}
                {semestersWithActivities.map((semester) => {
                  const semesterActivities = sourceActivities.filter(
                    (activity) => activity.yearSemester === semester,
                  );
                  return (
                    <ActivityPanel
                      key={semester}
                      {...(isCompactActivities ? { value: semester } : {})}
                      id={`semester-${semester}`}
                      data-semester={semester}
                      className={cn(
                        "semester-section scroll-mt-[var(--activity-scroll-offset)] lg:mb-20",
                        semester !== selectedSemesterFilter && "max-lg:hidden",
                      )}
                    >
                      <header className="hidden pb-5 lg:block">
                        <h2 className="text-[28px] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)] [letter-spacing:var(--sys-type-heading-tracking)]">
                          {semester}
                        </h2>
                      </header>

                      <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                        {semesterActivities.map((activity, activityIndex) => (
                          <button
                            key={activity.id}
                            type="button"
                            aria-label={`${activity.title} 활동 상세 보기`}
                            onClick={() => openActivity(activity)}
                            className="group touch-manipulation text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                          >
                            <article
                              data-surface="sheet"
                              className="h-full border border-border bg-background transition-colors duration-[var(--sys-motion-fast)] group-hover:border-primary"
                            >
                              <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-[var(--sys-workbench-strong)]">
                                {activity.images?.[0] ? (
                                  <Image
                                    src={activity.images[0]}
                                    alt={activity.title}
                                    fill
                                    loading={
                                      semester === semestersWithActivities[0] &&
                                      activityIndex === 0
                                        ? "eager"
                                        : "lazy"
                                    }
                                    sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1279px) 50vw, 28vw"
                                    className="object-contain transition-transform duration-[var(--sys-motion-state)] ease-[var(--sys-ease-standard)] group-hover:scale-[1.025] motion-reduce:transform-none"
                                  />
                                ) : (
                                  <span className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                                    등록된 이미지가 없습니다
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-col gap-2 p-4">
                                <div className="flex flex-wrap gap-1">
                                  {activity.categories.map((category) => (
                                    <Badge key={category} variant="secondary">
                                      {category}
                                    </Badge>
                                  ))}
                                </div>
                                <h3 className="[font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)] [letter-spacing:var(--sys-type-heading-tracking)]">
                                  {activity.title}
                                </h3>
                              </div>
                            </article>
                          </button>
                        ))}
                      </div>
                    </ActivityPanel>
                  );
                })}
              </div>
            </Tabs>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog
        open={selectedActivity !== null}
        onOpenChange={(open: boolean) => {
          if (!open) setSelectedActivity(null);
        }}
      >
        {selectedActivity && (
          <DialogContent
            data-surface="sheet"
            showCloseButton={false}
            className="gap-0 overflow-y-auto border-0 bg-background p-0 text-foreground sm:max-w-3xl"
          >
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="absolute right-3 top-3 z-30 border border-[var(--sys-rule)] bg-background/90! text-[var(--sys-ink)] shadow-[var(--sys-shadow-raised)] hover:bg-[var(--sys-sheet-muted)]!"
                />
              }
            >
              <X aria-hidden="true" />
              <span className="sr-only">닫기</span>
            </DialogClose>

            {selectedActivityImages.length ? (
              <Carousel
                key={selectedActivity.id}
                opts={{ loop: true }}
                setApi={setCarouselApi}
                className="border-b border-border bg-[var(--sys-workbench-strong)]"
                aria-label={`${selectedActivity.title} 이미지`}
              >
                <CarouselContent className="ml-0">
                  {selectedActivityImages.map((image, index) => (
                    <CarouselItem key={image} className="pl-0">
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <Image
                          src={image}
                          alt={`${selectedActivity.title} 이미지 ${index + 1}`}
                          fill
                          sizes="(max-width: 640px) calc(100vw - 2rem), 768px"
                          className="left-1/2! right-auto! h-full! w-auto! max-w-none! -translate-x-1/2 object-contain"
                        />
                        {selectedActivityImages.length > 1 && (
                          <button
                            type="button"
                            aria-label="다음 이미지 보기"
                            onClick={() => carouselApi?.scrollNext()}
                            className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ring"
                          />
                        )}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                {selectedActivityImages.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 border border-border bg-background/90 p-2">
                    {selectedActivityImages.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        aria-label={`${index + 1}번째 이미지로 이동`}
                        aria-current={index === currentImageIndex ? "true" : undefined}
                        onClick={() => carouselApi?.scrollTo(index)}
                        className={cn(
                          "h-1.5 transition-[width,background-color] duration-[var(--sys-motion-fast)]",
                          index === currentImageIndex ? "w-6 bg-primary" : "w-1.5 bg-border",
                        )}
                      />
                    ))}
                  </div>
                )}
              </Carousel>
            ) : (
              <div className="flex aspect-[16/9] items-center justify-center border-b border-border bg-muted text-sm text-muted-foreground">
                등록된 이미지가 없습니다
              </div>
            )}

            <DialogHeader className="gap-5 p-6 text-left sm:p-8">
              <div className="flex flex-wrap gap-2">
                <Badge>{selectedActivity.yearSemester}</Badge>
                {selectedActivity.categories.map((category) => (
                  <Badge key={category} variant="secondary">
                    {category}
                  </Badge>
                ))}
              </div>
              <DialogTitle className="text-[28px] [font-weight:var(--sys-type-title-weight)] [line-height:var(--sys-type-title-leading)] [letter-spacing:var(--sys-type-title-tracking)]">
                {selectedActivity.title}
              </DialogTitle>
              <DialogDescription>{selectedActivity.description}</DialogDescription>

            </DialogHeader>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
