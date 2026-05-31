"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// design-system/page.tsx 가이드라인을 반영한 6개 대표 프로젝트 실물 이미지 리소스셋
const featuredProjects = [
  {
    title: "StudyMate",
    description:
      "AI 기반 학습 관리 플랫폼으로 개인화된 학습 경험을 제공합니다.",
    image: "/projects/studymate.png", // 실물 png 연동
    tags: ["React", "Node.js", "OpenAI"],
    cohort: "12기",
    link: "#",
    char: "S",
    gradient: "from-cyan-500/20 to-blue-500/20",
    glowColor: "shadow-cyan-500/10 hover:shadow-cyan-500/25",
  },
  {
    title: "CampusEats",
    description: "대학교 주변 맛집 추천 및 공동 배달 매칭 서비스입니다.",
    image: "/projects/campuseats.png", // 실물 png 연동
    tags: ["Next.js", "Supabase", "Kakao API"],
    cohort: "12기",
    link: "#",
    char: "C",
    gradient: "from-amber-500/20 to-orange-500/20",
    glowColor: "shadow-orange-500/10 hover:shadow-orange-500/25",
  },
  {
    title: "ResumeBot",
    description: "취업 준비생을 위한 AI 이력서 첨삭 및 면접 연습 서비스입니다.",
    image: "/projects/resumebot.png", // 실물 png 연동
    tags: ["Vue.js", "FastAPI", "GPT-4"],
    cohort: "11기",
    link: "#",
    char: "R",
    gradient: "from-emerald-500/20 to-teal-500/20",
    glowColor: "shadow-emerald-500/10 hover:shadow-emerald-500/25",
  },
  {
    title: "GreenStep",
    description:
      "일상 속 탄소 발자국을 추적하고 친환경 습관을 만드는 앱입니다.",
    image: "/projects/greenstep.png", // 실물 png 연동
    tags: ["Flutter", "Firebase", "Charts"],
    cohort: "11기",
    link: "#",
    char: "G",
    gradient: "from-lime-500/20 to-green-500/20",
    glowColor: "shadow-lime-500/10 hover:shadow-lime-500/25",
  },
  {
    title: "GlowFit",
    description:
      "AI 기반 실시간 자세 피드백 및 개인 맞춤형 홈트레이닝 파트너입니다.",
    image: "/projects/glowfit.png", // 실물 png 연동
    tags: ["React Native", "TensorFlow", "FastAPI"],
    cohort: "12기",
    link: "#",
    char: "F",
    gradient: "from-pink-500/20 to-rose-500/20",
    glowColor: "shadow-pink-500/10 hover:shadow-pink-500/25",
  },
  {
    title: "PickMe",
    description: "실시간 투표 및 집단지성을 활용한 의사결정 플랫폼입니다.",
    image: "/projects/pickme.png", // 실물 png 연동
    tags: ["Next.js", "NestJS", "Socket.io"],
    cohort: "11기",
    link: "#",
    char: "P",
    gradient: "from-violet-500/20 to-purple-500/20",
    glowColor: "shadow-violet-500/10 hover:shadow-violet-500/25",
  },
];

export function ProjectsPreviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const N = featuredProjects.length;

  // 이미지 로딩 실패 시 예외 엠비언트 Fallback 핸들러
  const handleImageError = (title: string) => {
    setImageErrors((prev) => ({ ...prev, [title]: true }));
  };

  // 오른쪽에서 왼쪽 방향으로 흐르는 자동 롤링 (activeIndex 증가 방향)
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % N);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + N) % N);
  };

  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 1800); // 주기를 1.8초로 단축하여 카드가 더 자주 빠르게 순환하도록 설정
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isHovered, N]);

  // 각 index에 대응하는 3D Coverflow 오프셋 스타일 연산
  const getCardStyles = (index: number) => {
    let offset = index - activeIndex;

    // 무한 롤링을 위한 원형 인덱스 보정
    if (offset < -N / 2) offset += N;
    if (offset > N / 2) offset -= N;

    const isCenter = offset === 0;
    const absOffset = Math.abs(offset);

    // 화면에 5개 카드를 배치하기 위해 offset -2, -1, 0, 1, 2 범위를 벗어난 카드는 숨김 처리
    if (absOffset > 2) {
      return {
        opacity: 0,
        transform: `translateX(${offset * 120}%) scale(0.5) rotateY(0deg)`,
        zIndex: 0,
        pointerEvents: "none" as const,
      };
    }

    let translateX = 0;
    let scale = 1;
    const zIndex = 30 - absOffset * 10;
    const opacity = 1; // 모든 카드 투명도 100% (완전 불투명) 적용
    let rotateY = 0;

    // 투명도(Opacity)가 없는(1.0) 선명한 3D Coverflow 오프셋 정렬
    if (offset === 0) {
      translateX = 0;
      scale = 1.0;
      rotateY = 0;
    } else if (offset === -1) {
      translateX = -68;
      scale = 0.85;
      rotateY = 16; // Y축 회전으로 입체감 생성
    } else if (offset === 1) {
      translateX = 68;
      scale = 0.85;
      rotateY = -16;
    } else if (offset === -2) {
      translateX = -118;
      scale = 0.7;
      rotateY = 32;
    } else if (offset === 2) {
      translateX = 118;
      scale = 0.7;
      rotateY = -32;
    }

    return {
      opacity, // 항상 1.0 (투명도 없음)
      transform: `translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg)`,
      zIndex,
      cursor: "pointer", // 전체 클릭을 지원하므로 포인터 커서로 단일화
      pointerEvents: "auto" as const,
    };
  };

  return (
    <section className="py-24 relative overflow-hidden bg-[#08090d]">
      {/* Background Ambient Glow — design-system/page.tsx 히어로 글로우 차용 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08090d] via-transparent to-[#08090d]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[350px] bg-gradient-to-r from-primary/10 via-secondary/5 to-chart-4/10 rounded-full blur-3xl opacity-60 pointer-events-none z-0" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header — 중앙 정렬로 변경 및 전체보기 제거 */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-5">
          <h2 className="text-[28px] sm:text-[42px] font-extrabold text-white tracking-tight leading-tight text-balance">
            함께만든 <span className="text-primary font-black">프로젝트</span>를
            <br />
            만나보세요
          </h2>
        </div>

        {/* 3D Coverflow Carousel Area */}
        <div
          className="relative flex items-center justify-center min-h-[520px] select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Card Carousel Track */}
          <div
            className="relative w-full max-w-[420px] h-[420px] flex items-center justify-center"
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
          >
            {featuredProjects.map((project, index) => {
              const cardStyle = getCardStyles(index);
              const isCenter = index === activeIndex;
              const hasImageError = imageErrors[project.title];

              return (
                <article
                  key={project.title}
                  onClick={() => {
                    if (isCenter) {
                      // 중앙 활성 카드를 다시 누르면 바로 프로젝트 링크로 즉시 연결
                      window.open(
                        project.link,
                        "_blank",
                        "noopener,noreferrer",
                      );
                    } else {
                      // 비활성 카드를 누르면 해당 카드가 중앙으로 정렬
                      setActiveIndex(index);
                    }
                  }}
                  style={{
                    ...cardStyle,
                    // 카드가 넘어가는 무빙은 650ms로 늘려 3D 공간 상에서 쫀쫀하고 부드럽게 미끄러지도록 연출
                    transition:
                      "transform 650ms cubic-bezier(0.16, 1, 0.3, 1), opacity 650ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 300ms ease, border-color 300ms ease",
                  }}
                  // design-system/page.tsx의 radius-xl(16px -> rounded-2xl) 스펙 적용
                  className={`absolute w-full h-full rounded-2xl bg-card border border-white/10 overflow-hidden shadow-2xl ${project.glowColor} group`}
                >
                  {/* Full Area Visual Frame */}
                  <div className="relative w-full h-full overflow-hidden">
                    {/* 1. Main Project Cover Image (실물 고화질 렌더링) */}
                    {!hasImageError ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} 캡처 화면`}
                        fill
                        priority={isCenter}
                        onError={() => handleImageError(project.title)}
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-700 select-none pointer-events-none z-0"
                      />
                    ) : (
                      // Fallback Gradient if image fails or path is empty
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} flex items-center justify-center z-0`}
                      >
                        <span className="text-8xl font-bold text-white/10 select-none group-hover:scale-[1.02] transition-transform duration-500">
                          {project.char}
                        </span>
                      </div>
                    )}

                    {/* 2. Unified Bottom Info Panel (통합 단일 하단 정보 패널) */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-left bg-gradient-to-t from-black/95 via-black/75 to-transparent transition-all duration-500 ease-out group-hover:from-black/95 group-hover:via-black/80 group-hover:to-black/30 flex flex-col justify-end">
                      {/* 2-A. Header (Cohort & Title) - Always visible in same position */}
                      <div className="flex flex-col gap-1.5">
                        <div>
                          {/* design-system/page.tsx의 radius-sm(8px -> rounded-lg) 스펙 적용 */}
                          <Badge
                            variant="secondary"
                            className="text-[10px] px-2 py-0.5 rounded-lg bg-white/15 backdrop-blur-sm border-white/10 text-white select-none"
                          >
                            {project.cohort}
                          </Badge>
                        </div>
                        <h3 className="font-bold text-xl text-white drop-shadow-md tracking-tight font-sans">
                          {project.title}
                        </h3>
                      </div>

                      {/* 2-B. 60fps Grid Rows Transition for Ultra-Smooth Auto-Height Motion */}
                      {/* 오직 중앙에 정렬되어 활성화된 카드(isCenter)일 때만 호버 정보 확장이 부드럽게 이루어집니다. */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isCenter ? "grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                      >
                        <div className="overflow-hidden">
                          {/* Inner container to apply spring vertical delay sliding */}
                          <div className="pt-3 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] delay-75">
                            <p className="text-white/80 text-sm leading-relaxed mb-4 select-text font-sans">
                              {project.description}
                            </p>

                            {/* Technical Badges */}
                            <div className="flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="outline"
                                  className="rounded-lg text-[10px] py-0.5 px-2 font-mono border-white/15 bg-white/5 text-white/85 select-none"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Premium Control Navigation Arrows */}
          <div className="absolute left-4 right-4 sm:left-12 sm:right-12 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-40">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-card/65 backdrop-blur-md border border-white/5 hover:border-primary/20 text-white/70 hover:text-white pointer-events-auto transition-all shadow-md active:scale-95"
              aria-label="이전 프로젝트"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-card/65 backdrop-blur-md border border-white/5 hover:border-primary/20 text-white/70 hover:text-white pointer-events-auto transition-all shadow-md active:scale-95"
              aria-label="다음 프로젝트"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
