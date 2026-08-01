"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  UserRound,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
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
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalTextLink, TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/utils";
import { sessions } from "@/lib/sessions-data";

const FALLBACK_ACTIVITY_IMAGE =
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop";

const yearOptions = ["전체", "2026", "2025", "2024"];
const semesterOptions = ["전체", "1학기", "2학기"];
const difficultyOptions = ["전체", "입문", "보통", "심화"];
const yearItems = Object.fromEntries(yearOptions.map((value) => [value, value]));
const semesterItems = Object.fromEntries(
  semesterOptions.map((value) => [value, value]),
);
const difficultyItems = Object.fromEntries(
  difficultyOptions.map((value) => [value, value]),
);
const SESSION_PAGE_SIZE = 6;

// 확장된 활동 기록 데이터 목록 (기수별 풀 스크롤 방식 지원)
const activities = [
  // 2024-1 기수 활동
  {
    id: 1,
    title: "고라니 (Wild Safe)",
    category: "해커톤",
    yearSemester: "2024-1",
    subtitle: "청춘들의 열정이 가득한 프로젝트들을 만나보세요.",
    description: "딥러닝 알고리즘을 활용한 야생동물 충돌 감지 및 모바일 실시간 관제 대시보드 기획/개발 프로젝트입니다. 운전자와 산림 관리인에게 실시간 안전 알림을 제공합니다.",
    makers: "이수현, 백주열, 이영빈, 강대훈, 류호성",
    images: [
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop"
    ],
    links: [
      { label: "App Store", url: "#" },
      { label: "Play Store", url: "#" },
      { label: "Github", url: "https://github.com" }
    ]
  },
  {
    id: 2,
    title: "제주여행 네비게이터",
    category: "해커톤",
    yearSemester: "2024-1",
    subtitle: "청춘들의 열정이 가득한 프로젝트들을 만나보세요.",
    description: "제주도 로컬 감성 명소와 숨겨진 맛집을 큐레이션하고 최적화된 동선 맵을 실시간으로 그려주는 맞춤형 여행 루트 가이딩 네비게이션 서비스입니다.",
    makers: "김민재, 한서진, 정우철, 윤이지",
    images: [
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop"
    ],
    links: [
      { label: "웹 사이트", url: "#" },
      { label: "Github", url: "https://github.com" }
    ]
  },
  {
    id: 3,
    title: "청춘의 AI 커리어 코치",
    category: "해커톤",
    yearSemester: "2024-1",
    subtitle: "청춘들의 열정이 가득한 프로젝트들을 만나보세요.",
    description: "청년들의 일일 감성 일기 내용과 학습 로그 데이터를 머신러닝으로 분석해 개인의 성향에 어울리는 최적화된 실시간 행동 로드맵과 멘토 코칭을 제공합니다.",
    makers: "박재원, 신하은, 오진우, 최다솜, 이규하",
    images: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531746790731-6c087fecd793?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
    ],
    links: [
      { label: "App Store", url: "#" },
      { label: "Github", url: "https://github.com" }
    ]
  },
  // 2022-2 기수 활동
  {
    id: 4,
    title: "달리는 우체통",
    category: "네트워킹",
    yearSemester: "2022-2",
    subtitle: "아이디어를 결합하여 더 나은 가치를 공유합니다.",
    description: "포리프 동아리 부원 간 마음 전달을 위해 개발된 비대면 실시간 익명 편지 배달 서비스입니다. 감성을 더한 우체통 수신 오케스트레이션이 탑재되어 있습니다.",
    makers: "장하진, 임예은, 강선우, 조유나",
    images: [
      "https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
    ],
    links: [
      { label: "웹 사이트", url: "#" }
    ]
  },
  {
    id: 5,
    title: "마음 쉼표",
    category: "아이디어톤",
    yearSemester: "2022-2",
    subtitle: "아이디어를 결합하여 더 나은 가치를 공유합니다.",
    description: "복잡한 학업 및 프로젝트 일정 속 스트레스를 케어하는 일일 호흡 명상, 미니멀리즘 회고 저널 기록 보조 모바일 웹 프로토타입 제품입니다.",
    makers: "서현우, 배소현, 박지민",
    images: [
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=1200&auto=format&fit=crop"
    ],
    links: [
      { label: "App Store", url: "#" },
      { label: "Play Store", url: "#" }
    ]
  },
  // 2022-1 기수 활동
  {
    id: 6,
    title: "포리프 빌리지 (가평 MT)",
    category: "행사",
    yearSemester: "2022-1",
    subtitle: "가평에서 쏘아 올린 우리들의 따뜻한 협동심!",
    description: "코로나 완화 시기에 맞추어 전체 기수원들의 협동력 증진을 목적으로 1박 2일간 다양한 개발 세미나 및 팀 네트워킹 활동을 수행한 추억 보관소입니다.",
    makers: "FORIF 10기 운영진",
    images: [
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop"
    ],
    links: [
      { label: "활동 갤러리", url: "#" }
    ]
  },
];

// 이미지 속 우측 세로 기수 리스트
const activitySemesters = [
  "2024-1",
  "2022-2",
  "2022-1",
  "2021-2",
  "2021-1",
  "2020-2",
  "2020-1",
  "2019-1",
];

// 활동 기록의 상세 구조 인터페이스 정의 (no-explicit-any 규칙 준수)
interface ActivityDetail {
  id: number;
  title: string;
  category: string;
  yearSemester: string;
  subtitle: string;
  description: string;
  makers?: string;
  images?: string[];
  links?: { label: string; url: string }[];
}

export default function ArchivePage() {
  const [sessionQuery, setSessionQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("전체");
  const [selectedSemester, setSelectedSemester] = useState("전체");
  const [selectedDifficulty, setSelectedDifficulty] = useState("전체");
  const [sessionPage, setSessionPage] = useState(1);
  const [selectedSemesterFilter, setSelectedSemesterFilter] = useState("2024-1");
  const [selectedActivity, setSelectedActivity] = useState<ActivityDetail | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!carouselApi) return;
    const updateImageIndex = () => setCurrentImageIndex(carouselApi.selectedScrollSnap());
    updateImageIndex();
    carouselApi.on("select", updateImageIndex);
    return () => {
      carouselApi.off("select", updateImageIndex);
    };
  }, [carouselApi]);

  const semestersWithActivities = activitySemesters.filter((semester) =>
    activities.some((activity) => activity.yearSemester === semester),
  );
  const filteredSessions = sessions.filter((session) => {
    const normalizedQuery = sessionQuery.trim().toLocaleLowerCase("ko-KR");
    const matchesQuery =
      !normalizedQuery ||
      [session.title, session.mentor, session.schedule, ...session.tags, ...session.bullets]
        .join(" ")
        .toLocaleLowerCase("ko-KR")
        .includes(normalizedQuery);
    const matchesYear = selectedYear === "전체" || session.year === selectedYear;
    const matchesSemester =
      selectedSemester === "전체" || session.semester === selectedSemester;
    const matchesDifficulty =
      selectedDifficulty === "전체" || session.difficultyText === selectedDifficulty;
    return matchesQuery && matchesYear && matchesSemester && matchesDifficulty;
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
    setSelectedSemesterFilter(semester);
    document.getElementById(`semester-${semester}`)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  const openActivity = (activity: ActivityDetail) => {
    setSelectedActivity(activity);
    setCurrentImageIndex(0);
    setCarouselApi(undefined);
  };

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".semester-section");
    const observer = new IntersectionObserver(
      (entries) => {
        const activeSection = entries.find((entry) => entry.isIntersecting);
        const semester = activeSection?.target.getAttribute("data-semester");
        if (semester) setSelectedSemesterFilter(semester);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const selectedActivityImages = selectedActivity?.images?.length
    ? selectedActivity.images
    : [FALLBACK_ACTIVITY_IMAGE];
  const selectedActivityLinks =
    selectedActivity?.links?.filter((link) => link.url !== "#") ?? [];

  return (
    <main
      data-surface="sheet"
      className="min-h-screen overflow-x-clip bg-background pb-[var(--sys-section-space)] pt-16 text-foreground"
    >
      <div className="mx-auto w-full max-w-[var(--sys-container-max)] px-[var(--sys-gutter)]">
        <header className="max-w-[var(--sys-reading-max)] py-10 sm:py-12">
          <h1 className="[font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [line-height:var(--sys-type-title-leading)] [letter-spacing:var(--sys-type-title-tracking)]">
            아카이브
          </h1>
          <p className="mt-3 text-pretty [font-size:var(--sys-type-body-lg-size)] [line-height:var(--sys-type-body-lg-leading)] text-muted-foreground">
            멋쟁이사자처럼 부원들의 성장 동력인 모든 세션 자료와 유기적인
            활동 기록을 투명하게 공개합니다.
          </p>
        </header>

        <Tabs
          defaultValue="sessions"
          className="relative isolate w-full gap-0 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[linear-gradient(to_bottom,transparent_0%,var(--muted)_12rem,var(--muted)_calc(100%_-_12rem),transparent_100%)] before:content-['']"
        >
          <TabsList aria-label="아카이브 유형" className="w-full gap-8">
            <TabsTrigger value="sessions" className="flex-none px-0">
              세션 자료
            </TabsTrigger>
            <TabsTrigger value="activities" className="flex-none px-0">
              활동 기록
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sessions" className="pt-6 sm:pt-8">
            <div className="grid items-start gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] xl:gap-10">
              <aside
                aria-labelledby="session-filter-title"
                className="border border-border bg-background lg:sticky lg:top-20"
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
                    className="ml-auto font-mono tabular-nums [font-size:var(--sys-type-meta-size)] text-primary"
                  >
                    {filteredSessions.length}개
                  </p>
                </div>

                <FieldGroup className="gap-4 p-5 sm:p-6">
                  <SearchField
                    label="세션 검색"
                    labelHidden
                    placeholder="제목, 태그, 멘토 검색"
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
                      value={selectedYear}
                      onValueChange={(value) => {
                        if (!value) return;
                        setSelectedYear(value);
                        setSessionPage(1);
                      }}
                    >
                      <SelectTrigger id="archive-year" className="w-full">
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
                      value={selectedSemester}
                      onValueChange={(value) => {
                        if (!value) return;
                        setSelectedSemester(value);
                        setSessionPage(1);
                      }}
                    >
                      <SelectTrigger id="archive-semester" className="w-full">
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
                    <FieldLabel htmlFor="archive-difficulty">난이도</FieldLabel>
                    <Select
                      items={difficultyItems}
                      value={selectedDifficulty}
                      onValueChange={(value) => {
                        if (!value) return;
                        setSelectedDifficulty(value);
                        setSessionPage(1);
                      }}
                    >
                      <SelectTrigger id="archive-difficulty" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent data-surface="sheet" align="start">
                        <SelectGroup>
                          {difficultyOptions.map((difficulty) => (
                            <SelectItem key={difficulty} value={difficulty}>
                              {difficulty}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>

                </FieldGroup>

                <div className="border-t border-border bg-muted p-5 sm:p-6">
                  <Dialog>
                    <DialogTrigger
                      render={<Button type="button" variant="secondary" className="w-full" />}
                    >
                      <BookOpen data-icon="inline-start" aria-hidden="true" />
                      세션 개설
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>세션 개설 가이드</DialogTitle>
                        <DialogDescription>
                          운영진과 논의하기 전에 아래 내용을 먼저 정리해 주세요.
                        </DialogDescription>
                      </DialogHeader>

                      <section aria-labelledby="session-requirements-title">
                        <h3
                          id="session-requirements-title"
                          className="mb-3 [font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)] [line-height:var(--sys-type-ui-leading)]"
                        >
                          준비할 내용
                        </h3>
                        <dl className="grid border border-border sm:grid-cols-2">
                          {[
                            ["주제와 목표", "세션명, 한 줄 소개, 완료 후 얻는 결과"],
                            ["대상과 난이도", "권장 대상, 필요한 선행 지식"],
                            ["일정과 모집", "진행 요일·시간, 기간, 모집 일정"],
                            ["운영 계획", "회차별 커리큘럼, 자료와 과제 방식"],
                          ].map(([term, description]) => (
                            <div
                              key={term}
                              className="border-b border-border p-4 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
                            >
                              <dt className="[font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)]">
                                {term}
                              </dt>
                              <dd className="mt-1 text-pretty [font-size:var(--sys-type-meta-size)] [line-height:var(--sys-type-meta-leading)] text-muted-foreground">
                                {description}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </section>

                      <section aria-labelledby="session-guide-title" className="bg-muted p-4">
                        <h3
                          id="session-guide-title"
                          className="[font-size:var(--sys-type-ui-size)] [font-weight:var(--sys-type-ui-weight)] [line-height:var(--sys-type-ui-leading)]"
                        >
                          진행 가이드
                        </h3>
                        <ul className="mt-3 grid list-disc gap-2 pl-5 [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                          <li>목표와 대상이 한눈에 이해되도록 범위를 좁혀 정합니다.</li>
                          <li>회차별 학습 내용과 결과물을 미리 구분합니다.</li>
                          <li>공유할 자료와 일정 변경 방식을 함께 정합니다.</li>
                        </ul>
                      </section>

                      <DialogFooter className="items-center sm:justify-between">
                        <TextLink href="/docs">
                          전체 스터디 가이드
                          <ArrowUpRight aria-hidden="true" />
                        </TextLink>
                        <DialogClose render={<Button type="button" variant="secondary" />}>
                          확인
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </aside>

              <div id="session-results" className="min-w-0 scroll-mt-24">
                {filteredSessions.length ? (
                  <>
                    <div className="flex flex-col gap-4">
                      {paginatedSessions.map((session) => {
                        const introduction = `${session.bullets
                          .map((bullet) => bullet.replace(/[.!?]$/, ""))
                          .join(". ")}.`;

                        return (
                          <Link
                            key={session.id}
                            href={`/archive/${session.id}`}
                            aria-label={`${session.title} 세션 상세 보기`}
                            className="group block border border-border bg-background transition-[background-color,border-color] duration-[var(--sys-motion-fast)] hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                          >
                            <article className="grid gap-6 p-5 sm:p-6 xl:grid-cols-[minmax(0,1fr)_minmax(18rem,0.72fr)] xl:gap-8">
                              <div className="min-w-0 self-center">
                                <div className="mb-4 flex flex-wrap gap-2">
                                  <Badge
                                    variant={
                                      session.applyStatus === "open"
                                        ? "positive"
                                        : session.applyStatus === "ready"
                                          ? "warning"
                                          : "neutral"
                                    }
                                  >
                                    {session.applyStatus === "open"
                                      ? "모집 중"
                                      : session.applyStatus === "ready"
                                        ? "모집 예정"
                                        : "모집 마감"}
                                  </Badge>
                                  {session.tags.map((tag) => (
                                    <Badge key={tag} variant="neutral">{tag}</Badge>
                                  ))}
                                </div>
                                <h2 className="text-balance text-[28px] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)] [letter-spacing:var(--sys-type-heading-tracking)] group-hover:text-primary">
                                  {session.title}
                                </h2>
                                <p className="mt-4 max-w-[var(--sys-reading-max)] text-pretty [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                                  {introduction}
                                </p>
                              </div>

                              <div className="min-w-0 rounded-[var(--sys-radius-workbench)] bg-muted p-5 transition-colors duration-[var(--sys-motion-fast)] group-hover:bg-accent sm:p-6">
                                <dl className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-3 gap-y-3 [font-size:var(--sys-type-body-size)]">
                                  <dt className="font-mono [font-size:var(--sys-type-meta-size)] text-muted-foreground">멘토</dt>
                                  <dd>{session.mentor}</dd>
                                  <dt className="font-mono [font-size:var(--sys-type-meta-size)] text-muted-foreground">일정</dt>
                                  <dd>{session.schedule}</dd>
                                  <dt className="font-mono [font-size:var(--sys-type-meta-size)] text-muted-foreground">난이도</dt>
                                  <dd className="flex min-w-0 items-center gap-3">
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
                                </dl>
                              </div>
                            </article>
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
                        setSelectedDifficulty("전체");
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
            <div className="grid items-start gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_9rem]">
              <aside
                aria-label="활동 기록 기수"
                className="order-first overflow-x-auto py-2 lg:order-last lg:sticky lg:top-20 lg:pl-5"
              >
                <div className="flex w-max gap-2 lg:w-full lg:flex-col">
                  {semestersWithActivities.map((semester) => (
                    <Button
                      key={semester}
                      type="button"
                      variant={selectedSemesterFilter === semester ? "secondary" : "ghost"}
                      size="sm"
                      aria-current={selectedSemesterFilter === semester ? "location" : undefined}
                      onClick={() => handleSemesterClick(semester)}
                      className="justify-start font-mono"
                    >
                      {semester}
                    </Button>
                  ))}
                </div>
              </aside>

              <div className="min-w-0">
                {semestersWithActivities.map((semester) => {
                  const semesterActivities = activities.filter(
                    (activity) => activity.yearSemester === semester,
                  );
                  const subtitle =
                    semesterActivities[0]?.subtitle ??
                    "청춘들의 열정이 가득한 프로젝트들을 만나보세요.";

                  return (
                    <section
                      key={semester}
                      id={`semester-${semester}`}
                      data-semester={semester}
                      className="semester-section mb-[var(--sys-section-space)] scroll-mt-28"
                    >
                      <header className="grid gap-3 py-6 md:grid-cols-[10rem_1fr] md:items-end">
                        <h2 className="[font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [line-height:var(--sys-type-title-leading)] [letter-spacing:var(--sys-type-title-tracking)]">
                          {semester}
                        </h2>
                        <p className="max-w-[var(--sys-reading-max)] text-pretty [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                          {subtitle}
                        </p>
                      </header>

                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {semesterActivities.map((activity, activityIndex) => (
                          <button
                            key={activity.id}
                            type="button"
                            aria-label={`${activity.title} 활동 상세 보기`}
                            onClick={() => openActivity(activity)}
                            className={cn(
                              "group touch-manipulation text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                              semesterActivities.length % 2 === 1 &&
                                activityIndex === 0 &&
                                "md:col-span-2",
                            )}
                          >
                            <article
                              data-surface="sheet"
                              className="h-full bg-background"
                            >
                              <div
                                className={cn(
                                  "relative aspect-[4/3] overflow-hidden rounded-[var(--sys-radius-workbench)] bg-muted",
                                  semesterActivities.length % 2 === 1 &&
                                    activityIndex === 0 &&
                                    "md:aspect-[16/7]",
                                )}
                              >
                                <Image
                                  src={activity.images?.[0] ?? FALLBACK_ACTIVITY_IMAGE}
                                  alt={activity.title}
                                  fill
                                  loading={
                                    semester === semestersWithActivities[0] &&
                                    activityIndex === 0
                                      ? "eager"
                                      : "lazy"
                                  }
                                  sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1279px) 50vw, 33vw"
                                  className="object-cover transition-opacity duration-[var(--sys-motion-fast)] group-hover:opacity-90"
                                />
                              </div>
                              <div className="flex flex-col gap-3 px-1 py-4">
                                <Badge variant="neutral">{activity.category}</Badge>
                                <h3 className="[font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)] [letter-spacing:var(--sys-type-heading-tracking)]">
                                  {activity.title}
                                </h3>
                              </div>
                            </article>
                          </button>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog
        open={selectedActivity !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedActivity(null);
        }}
      >
        {selectedActivity && (
          <DialogContent
            data-surface="sheet"
            showCloseButton={false}
            className="gap-0 overflow-y-auto bg-background p-0 text-foreground sm:max-w-3xl"
          >
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="secondary"
                  size="icon-sm"
                  className="absolute right-3 top-3 z-30"
                />
              }
            >
              <X aria-hidden="true" />
              <span className="sr-only">닫기</span>
            </DialogClose>

            <Carousel
              key={selectedActivity.id}
              opts={{ loop: true }}
              setApi={setCarouselApi}
              className="border-b border-border bg-muted"
              aria-label={`${selectedActivity.title} 이미지`}
            >
              <CarouselContent className="ml-0">
                {selectedActivityImages.map((image, index) => (
                  <CarouselItem key={image} className="pl-0">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={image}
                        alt={`${selectedActivity.title} 이미지 ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) calc(100vw - 2rem), 768px"
                        className="object-cover"
                      />
                      {selectedActivityImages.length > 1 && (
                        <button
                          type="button"
                          aria-label="다음 이미지 보기"
                          onClick={() => carouselApi?.scrollNext()}
                          className="absolute inset-0 cursor-e-resize focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ring"
                        />
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              {selectedActivityImages.length > 1 && (
                <>
                  <CarouselPrevious
                    variant="secondary"
                    size="icon-sm"
                    aria-label="이전 이미지"
                    className="left-3 z-20"
                  />
                  <CarouselNext
                    variant="secondary"
                    size="icon-sm"
                    aria-label="다음 이미지"
                    className="right-3 z-20"
                  />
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
                  <Badge
                    variant="secondary"
                    className="absolute bottom-4 right-4 z-20 font-mono"
                  >
                    {currentImageIndex + 1} / {selectedActivityImages.length}
                  </Badge>
                </>
              )}
            </Carousel>

            <DialogHeader className="gap-5 p-6 text-left sm:p-8">
              <div className="flex flex-wrap gap-2">
                <Badge>{selectedActivity.yearSemester}</Badge>
                <Badge variant="neutral">{selectedActivity.category}</Badge>
              </div>
              <DialogTitle className="[font-size:var(--sys-type-title-size)] [line-height:var(--sys-type-title-leading)] [letter-spacing:var(--sys-type-title-tracking)]">
                {selectedActivity.title}
              </DialogTitle>
              <DialogDescription>{selectedActivity.description}</DialogDescription>

              {selectedActivity.makers && (
                <>
                  <Separator />
                  <dl className="grid gap-2 [font-size:var(--sys-type-body-size)] sm:grid-cols-[6rem_1fr]">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <UserRound aria-hidden="true" className="size-4" />
                      만든 사람
                    </dt>
                    <dd>{selectedActivity.makers}</dd>
                  </dl>
                </>
              )}

              {selectedActivityLinks.length > 0 && (
                <div className="flex flex-wrap gap-5">
                  {selectedActivityLinks.map((link) => (
                    <ExternalTextLink key={link.label} href={link.url} target="_blank">
                      {link.label}
                      <ArrowUpRight aria-hidden="true" />
                    </ExternalTextLink>
                  ))}
                </div>
              )}
            </DialogHeader>
          </DialogContent>
        )}
      </Dialog>
    </main>
  );
}
