"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  TrendingUp,
  Layers,
  Code,
  Database,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { sessions } from "@/lib/sessions-data";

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
  // 스터디 필터 상태
  const [selectedYear, setSelectedYear] = useState("2026");
  const [selectedSemester, setSelectedSemester] = useState("1학기");
  const [selectedDifficulty, setSelectedDifficulty] = useState("전체");

  // 활동 기록 타임라인 앵커 메뉴 활성 기수 트래킹 상태
  const [selectedSemesterFilter, setSelectedSemesterFilter] =
    useState("2024-1");

  // 활동 기록 모달 제어 상태
  const [selectedActivity, setSelectedActivity] = useState<ActivityDetail | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);

  // 단축키 제어 (ESC 닫기, 좌우 방향키 슬라이드 이동)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedActivity) return;
      const images = selectedActivity.images || [];
      if (e.key === "Escape") {
        setSelectedActivity(null);
      } else if (e.key === "ArrowLeft" && images.length > 0) {
        setCurrentImageIndex((prev) =>
          prev === 0 ? images.length - 1 : prev - 1
        );
      } else if (e.key === "ArrowRight" && images.length > 0) {
        setCurrentImageIndex((prev) =>
          prev === images.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedActivity]);

  // 모달 활성화 시 스크롤 잠금
  useEffect(() => {
    if (selectedActivity) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedActivity]);

  // 실제 activities 데이터가 존재하는 기수들만 필터링 (앵커 및 섹션 연동)
  const semestersWithActivities = activitySemesters.filter((sem) =>
    activities.some((act) => act.yearSemester === sem),
  );

  // 스터디 필터링
  const filteredSessions = sessions.filter((session) => {
    const matchesYear =
      selectedYear === "전체" || session.year === selectedYear;
    const matchesSemester =
      selectedSemester === "전체" || session.semester === selectedSemester;
    const matchesDifficulty =
      selectedDifficulty === "전체" ||
      session.difficultyText === selectedDifficulty;
    return matchesYear && matchesSemester && matchesDifficulty;
  });

  // 기수 버튼 누르면 해당 기수 위치(섹션)로 부드럽게 스크롤 이동
  const handleSemesterClick = (sem: string) => {
    setSelectedSemesterFilter(sem);
    const element = document.getElementById(`semester-${sem}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Scroll Spy: 사용자가 스크롤할 때 현재 활성 기수 감지하여 우측 사이드바에 하이라이트
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px", // 뷰포트 상단 영역에 닿았을 때 감지 조건
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sem = entry.target.getAttribute("data-semester");
          if (sem) {
            setSelectedSemesterFilter(sem);
          }
        }
      });
    };

    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions,
    );
    const sections = document.querySelectorAll(".semester-section");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);


  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#08090d] relative overflow-x-clip bg-noise-overlay bg-mesh-dark">
      {/* 앰비언트 글로우 데코레이터 */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/[0.03] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <header className="max-w-3xl mx-auto text-center mb-12 animate-reveal">
          <h1 className="text-4xl sm:text-5xl font-bold mb-5 tracking-tight text-white">
            <span className="gradient-text">아카이브</span>
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed text-pretty">
            멋쟁이사자처럼 부원들의 성장 동력인 모든 세션 자료와 유기적인 활동
            기록을 투명하게 공개합니다.
          </p>
        </header>

        {/* Tabs */}
        <Tabs defaultValue="sessions" className="w-full mx-auto">
          <TabsList className="grid w-full max-w-xs mx-auto grid-cols-2 h-11 p-1 bg-card/60 border border-white/5 backdrop-blur-md rounded-xl elevation-1 mb-10">
            <TabsTrigger
              value="sessions"
                  className="rounded-lg h-full data-active:bg-primary data-active:text-primary-foreground data-active:border-transparent dark:data-active:bg-primary dark:data-active:text-primary-foreground dark:data-active:border-transparent transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] font-medium text-sm text-muted-foreground"
            >
              세션 자료
            </TabsTrigger>
            <TabsTrigger
              value="activities"
                  className="rounded-lg h-full data-active:bg-primary data-active:text-primary-foreground data-active:border-transparent dark:data-active:bg-primary dark:data-active:text-primary-foreground dark:data-active:border-transparent transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] font-medium text-sm text-muted-foreground"
            >
              활동 기록
            </TabsTrigger>
          </TabsList>

          {/* Sessions Tab (세션 자료 목록) */}
          <TabsContent value="sessions" className="focus-visible:outline-none">
            {/* 상단 정교한 필터 셀렉터 및 가이드 버튼 영역 */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="flex items-center gap-4 flex-wrap">
                {/* 스터디 진행 연도 필터 */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase pl-0.5">
                    스터디 진행 연도
                  </label>
                  <div className="relative min-w-[130px]">
                    <select
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full bg-[#111218] border border-white/10 text-white rounded-lg pl-3.5 pr-9 py-2.5 text-sm focus:outline-none appearance-none cursor-pointer focus:border-white/20 transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] font-medium"
                    >
                      <option value="2026">2026</option>
                      <option value="2025">2025</option>
                      <option value="2024">2024</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/50 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* 스터디 진행 학기 필터 */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase pl-0.5">
                    스터디 진행 학기
                  </label>
                  <div className="relative min-w-[130px]">
                    <select
                      value={selectedSemester}
                      onChange={(e) => setSelectedSemester(e.target.value)}
                  className="w-full bg-[#111218] border border-white/10 text-white rounded-lg pl-3.5 pr-9 py-2.5 text-sm focus:outline-none appearance-none cursor-pointer focus:border-white/20 transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] font-medium"
                    >
                      <option value="1학기">1학기</option>
                      <option value="2학기">2학기</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/50 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* 난이도 필터 */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold text-muted-foreground tracking-wider uppercase pl-0.5">
                    난이도
                  </label>
                  <div className="relative min-w-[130px]">
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full bg-[#111218] border border-white/10 text-white rounded-lg pl-3.5 pr-9 py-2.5 text-sm focus:outline-none appearance-none cursor-pointer focus:border-white/20 transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] font-medium"
                    >
                      <option value="전체">전체</option>
                      <option value="입문">입문</option>
                      <option value="보통">보통</option>
                      <option value="심화">심화</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/50 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* 스터디 가이드 버튼 */}
              <button
                onClick={() => window.open("/docs", "_blank")}
                className="bg-white text-[#08090d] hover:bg-white/90 active:scale-[var(--scale-press)] font-semibold text-sm px-4.5 py-2.5 rounded-lg flex items-center gap-1.5 transition-[transform,background-color,color,box-shadow] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] self-start md:self-end shadow-[0_4px_12px_rgba(255,255,255,0.1)] motion-reduce:transform-none"
              >
                스터디 가이드
                <ArrowUpRight className="w-4 h-4 text-[#08090d]" />
              </button>
            </div>

            {/* 스터디 카드 목록 */}
            {filteredSessions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredSessions.map((session) => {
                  const renderIcon = () => {
                    switch (session.iconType) {
                      case "stairs":
                        return <Layers className="w-3.5 h-3.5 text-white/90" />;
                      case "chart":
                        return (
                          <TrendingUp className="w-3.5 h-3.5 text-white/90" />
                        );
                      case "code":
                        return <Code className="w-3.5 h-3.5 text-white/90" />;
                      case "database":
                        return (
                          <Database className="w-3.5 h-3.5 text-white/90" />
                        );
                      default:
                        return <Layers className="w-3.5 h-3.5 text-white/90" />;
                    }
                  };

                  return (
                    <Link
                      key={session.id}
                      href={`/archive/${session.id}`}
                      className="flex flex-col group cursor-pointer"
                    >
                      {/* 그라데이션 카드 본체 */}
                      <div
                  className={`w-full rounded-[2.2rem] bg-gradient-to-b ${session.gradient} p-8 flex flex-col justify-between shadow-[0_15px_35px_rgba(0,0,0,0.35)] relative overflow-hidden transition-[transform,box-shadow] duration-[var(--sys-motion-layout)] ease-[var(--sys-ease-standard)] hover:-translate-y-2.5 hover:shadow-[0_25px_50px_rgba(59,130,246,0.3)] min-h-[480px] motion-reduce:transform-none`}
                      >
                        <div className="absolute inset-0 bg-white/[0.02] bg-noise-overlay pointer-events-none" />
                        <div className="absolute top-0 right-0 w-36 h-36 bg-white/5 rounded-full blur-3xl pointer-events-none" />

                        <div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {session.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="inline-flex items-center bg-white/15 backdrop-blur-md text-white border border-white/10 text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-md tracking-tight"
                                >
                                  {tag}
                                </span>
                              ))}
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white/15 backdrop-blur-md border border-white/10 shrink-0">
                                {renderIcon()}
                              </span>
                            </div>

                            <span className="font-serif italic text-white/90 text-lg font-bold tracking-wider pl-2 select-none">
                              forif
                            </span>
                          </div>

                          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug mt-12 mb-8 select-all">
                            {session.title}
                          </h3>
                        </div>

                        <div className="mt-auto">
                          <div className="space-y-3 text-xs text-white/90 mb-5">
                            <div className="flex items-center gap-1">
                              <span className="text-white/60 w-14 shrink-0 tracking-[0.55em] text-[11px]">
                                멘토
                              </span>
                              <span className="font-semibold text-white/95">
                                {session.mentor}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-white/60 w-14 shrink-0 tracking-[0.55em] text-[11px]">
                                일정
                              </span>
                              <span className="font-semibold text-white/95">
                                {session.schedule}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-white/60 w-14 shrink-0 tracking-[0.1em] text-[11px]">
                                난이도
                              </span>
                              <div className="flex items-center gap-1.5 pl-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <span
                                    key={i}
                    className={`w-2.5 h-2.5 rounded-full transition-[transform,background-color,opacity] duration-[var(--sys-motion-state)] ease-[var(--sys-ease-standard)] ${
                                      i < session.difficulty
                                        ? "bg-[#f97316] shadow-[0_0_8px_rgba(249,115,22,0.9)]"
                                        : "bg-white/20"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="w-full h-px bg-white/10 my-4.5" />

                          <ul className="space-y-2 text-xs text-white/85 leading-relaxed font-normal">
                            {session.bullets.map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-1.5"
                              >
                                <span className="text-white/50 mt-1 shrink-0">
                                  •
                                </span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* 카드 하단 외부 메타 정보 라벨 */}
                      <div className="mt-4.5 px-3 select-all">
                      <h4 className="text-base font-bold leading-snug tracking-tight text-white transition-colors duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group-hover:text-primary">
                          {session.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1 font-medium">
                          {session.mentor}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 bg-card/30 border border-white/5 backdrop-blur-md rounded-2xl elevation-1">
                <p className="text-muted-foreground text-sm">
                  해당 조건의 스터디 세션 자료가 아직 없습니다.
                </p>
              </div>
            )}
          </TabsContent>

          {/* Activities Tab (모든 기수 스크롤 앵커 뷰 구현) */}
          <TabsContent
            value="activities"
            className="focus-visible:outline-none"
          >
            <div className="flex flex-col md:flex-row gap-10 items-start mt-6">
              {/* 좌측: 모든 활동 기록 순차 렌더링 영역 */}
              <div className="flex-1 min-w-0">
                {semestersWithActivities.map((sem) => {
                  const semesterActivities = activities.filter(
                    (act) => act.yearSemester === sem,
                  );
                  const subtitle =
                    semesterActivities[0]?.subtitle ||
                    "청춘들의 열정이 가득한 프로젝트들을 만나보세요.";

                  return (
                    <section
                      key={sem}
                      id={`semester-${sem}`}
                      data-semester={sem}
                      className="semester-section mb-20 scroll-mt-28 animate-reveal"
                    >
                      {/* 기수 타이틀 및 소개글 */}
                      <div className="mb-8">
                        <h2 className="text-[44px] font-black text-white tracking-tighter mb-2">
                          {sem}
                        </h2>
                        <p className="text-[15px] text-muted-foreground/90 font-medium">
                          {subtitle}
                        </p>
                      </div>

                      {/* 3열 카툰 일러스트 카드 그리드 */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {semesterActivities.map((activity) => (
                          <div
                            key={activity.id}
                            className="flex flex-col group cursor-pointer"
                            onClick={() => {
                              setSelectedActivity(activity);
                              setCurrentImageIndex(0);
                            }}
                          >
                            {/* 활동 썸네일 박스 (디자인 시스템 적용) */}
                            <div className="aspect-[4/3] w-full rounded-[16px] overflow-hidden bg-card border border-white/5 relative elevation-2 card-interactive glass-interactive">
                              {/* 이미지 */}
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={activity.images?.[0] || "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop"}
                                alt={activity.title}
                                className="w-full h-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-default)] group-hover:scale-105"
                              />
                              {/* 호버 오버레이 */}
                              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.04] transition-colors duration-[var(--duration-fast)] pointer-events-none" />
                            </div>

                            {/* 카드 하단 정보 라벨 (타이포그래피 시스템 적용) */}
                            <div className="mt-4 px-1 select-all">
                              <h4 className="text-lg font-bold text-white tracking-tight leading-snug group-hover:text-primary transition-colors duration-[var(--duration-fast)]">
                                {activity.title}
                              </h4>
                              <p className="text-sm text-muted-foreground mt-1 font-medium">
                                {activity.category}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>

              {/* 우측: 세로 기수 필터 사이드바 (데스크톱 환경에서는 top-32에 고정되어 섹션을 안내하는 스티키 메뉴) */}
              <div className="w-full md:w-[130px] shrink-0 border-l border-white/10 pl-6 flex flex-col pt-1.5 md:sticky md:top-32 self-start">
                {/* 기수 세로 목록 버튼 그룹 */}
                <div className="flex flex-row md:flex-col gap-5 overflow-x-auto md:overflow-x-visible pb-3 md:pb-0 scrollbar-none">
                  {semestersWithActivities.map((sem) => {
                    const isSelected = selectedSemesterFilter === sem;
                    return (
                      <button
                        key={sem}
                        onClick={() => handleSemesterClick(sem)}
                className={`text-sm font-bold tracking-tight text-left transition-[transform,color,opacity] duration-[var(--sys-motion-state)] ease-[var(--sys-ease-standard)] relative pl-0 md:pl-2 whitespace-nowrap active:scale-95 py-0.5 select-none motion-reduce:transform-none ${
                          isSelected
                            ? "text-white font-extrabold"
                            : "text-muted-foreground/50 hover:text-white/80"
                        }`}
                      >
                        {/* 데스크톱 연동 왼쪽 블루 원형 포인트 인디케이터 */}
                        {isSelected && (
                          <span className="hidden md:block absolute left-[-29px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#3b82f6] shadow-[0_0_8px_#3b82f6]" />
                        )}
                        {sem}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* 모달 애니메이션 Keyframe 주입 */}
      <style>{`
        @keyframes modalScaleUp {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(12px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-modal-scale {
          animation: modalScaleUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* 활동 기록 상세 카드 뷰어 모달 */}
      {selectedActivity && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[3px] transition-opacity duration-[var(--sys-motion-state)] ease-[var(--sys-ease-standard)]"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="relative w-full max-w-[560px] bg-white rounded-[2rem] shadow-[0_25px_60px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col animate-modal-scale border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 안전한 렌더링을 위한 가드 상수 추출 */}
            {(() => {
              const activityImages = selectedActivity.images || [
                "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop"
              ];

              return (
                <>
                  {/* 닫기 버튼 */}
                  <button
                    onClick={() => setSelectedActivity(null)}
              className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-black/40 hover:bg-black/65 text-white transition-[transform,background-color,opacity] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] active:scale-90 motion-reduce:transform-none"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* 상단 캐러셀 슬라이더 영역 */}
                  <div
                    className="relative aspect-[16/10] w-full overflow-hidden bg-black group/slider select-none cursor-pointer"
                    onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
                    onTouchEnd={(e) => {
                      const touchEndX = e.changedTouches[0].clientX;
                      const diff = touchStartX - touchEndX;
                      if (diff > 45) {
                        // Swipe Left -> Next Image
                        setCurrentImageIndex((prev) =>
                          prev === activityImages.length - 1 ? 0 : prev + 1
                        );
                      } else if (diff < -45) {
                        // Swipe Right -> Prev Image
                        setCurrentImageIndex((prev) =>
                          prev === 0 ? activityImages.length - 1 : prev - 1
                        );
                      }
                    }}
                    onClick={() => {
                      // 이미지 영역 클릭 시 다음 이미지로 순환 이동
                      setCurrentImageIndex((prev) =>
                        prev === activityImages.length - 1 ? 0 : prev + 1
                      );
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activityImages[currentImageIndex] || activityImages[0]}
                      alt={`${selectedActivity.title} 이미지 ${currentImageIndex + 1}`}
              className="w-full h-full object-cover transition-[transform,opacity] duration-[var(--sys-motion-layout)] ease-[var(--sys-ease-standard)] motion-reduce:transition-none"
                    />

                    {/* 그라데이션 오버레이 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20 pointer-events-none" />

                    {/* 이전 화살표 버튼 */}
                    {activityImages.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // 이미지 클릭 이벤트 전파 방지
                          setCurrentImageIndex((prev) =>
                            prev === 0 ? activityImages.length - 1 : prev - 1
                          );
                        }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-black/65 text-white opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 transition-[transform,background-color,opacity] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] shadow-md z-20 motion-reduce:transform-none"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    )}

                    {/* 다음 화살표 버튼 */}
                    {activityImages.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // 이미지 클릭 이벤트 전파 방지
                          setCurrentImageIndex((prev) =>
                            prev === activityImages.length - 1 ? 0 : prev + 1
                          );
                        }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-black/65 text-white opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 transition-[transform,background-color,opacity] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] shadow-md z-20 motion-reduce:transform-none"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    )}

                    {/* 도트 네비게이션 */}
                    {activityImages.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10" onClick={(e) => e.stopPropagation()}>
                        {activityImages.map((_: string, i: number) => (
                          <button
                            key={i}
                            onClick={() => setCurrentImageIndex(i)}
                    className={`h-1.5 rounded-full transition-[width,background-color,opacity] duration-[var(--sys-motion-state)] ease-[var(--sys-ease-standard)] ${
                              i === currentImageIndex ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    {/* 카운터 뱃지 */}
                    <div className="absolute bottom-4 right-4 bg-black/55 text-[10.5px] font-black text-white px-2 py-0.5 rounded-md font-mono select-none z-10">
                      {currentImageIndex + 1} / {activityImages.length}
                    </div>
                  </div>

                  {/* 하단 상세 정보 영역 */}
                  <div className="p-8 flex flex-col bg-white">
                    {/* 카테고리 / 기수 정보 */}
                    <div className="flex items-center gap-2 mb-3.5 flex-wrap">
                      <span className="inline-flex items-center bg-[#3b82f6]/10 text-[#3b82f6] text-[10px] font-black px-2.5 py-1 rounded-md tracking-tight">
                        {selectedActivity.yearSemester}
                      </span>
                      <span className="inline-flex items-center bg-gray-100 text-gray-600 text-[10px] font-bold px-2.5 py-1 rounded-md tracking-tight">
                        {selectedActivity.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-tight mb-2.5 select-all">
                      {selectedActivity.title}
                    </h3>

                    <p className="text-[13.5px] text-gray-600 font-medium leading-relaxed mb-2">
                      {selectedActivity.description}
                    </p>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
