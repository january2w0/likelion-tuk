"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./home.module.css";

const projects = [
  {
    title: "StudyMate",
    category: "AI 학습 관리",
    description: "학습 패턴을 분석해 개인별 계획과 피드백을 제안하는 AI 학습 파트너",
    image: "/projects/studymate.png",
    tech: ["React", "Node.js", "OpenAI"],
    cohort: "12TH",
  },
  {
    title: "CampusEats",
    category: "교내 맛집 · 배달",
    description: "학교 주변 메뉴 탐색부터 공동 주문까지 한 번에 연결하는 캠퍼스 푸드 플랫폼",
    image: "/projects/campuseats.png",
    tech: ["Next.js", "Supabase", "Kakao"],
    cohort: "12TH",
  },
  {
    title: "ResumeBot",
    category: "AI 커리어",
    description: "이력서를 분석하고 직무별 모의 면접을 제공하는 취업 준비 서비스",
    image: "/projects/resumebot.png",
    tech: ["Vue", "FastAPI", "GPT-4"],
    cohort: "11TH",
  },
  {
    title: "GreenStep",
    category: "탄소 발자국",
    description: "일상 속 친환경 실천을 기록하고 탄소 절감량을 시각화하는 모바일 서비스",
    image: "/projects/greenstep.png",
    tech: ["Flutter", "Firebase", "Charts"],
    cohort: "11TH",
  },
  {
    title: "GlowFit",
    category: "AI 홈 트레이닝",
    description: "카메라로 자세를 분석해 실시간 교정 피드백을 제공하는 운동 코치",
    image: "/projects/glowfit.png",
    tech: ["React Native", "TensorFlow", "FastAPI"],
    cohort: "12TH",
  },
  {
    title: "PickMe",
    category: "실시간 투표",
    description: "행사와 팀 의사결정을 빠르게 만드는 실시간 참여형 투표 플랫폼",
    image: "/projects/pickme.png",
    tech: ["Next.js", "NestJS", "Socket.io"],
    cohort: "11TH",
  },
];

const filters = ["ALL", ...Array.from(new Set(projects.map((project) => project.cohort)))];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ProjectsPreviewSection() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const activeIndexRef = useRef(0);
  const pendingIndexRef = useRef<number | null>(null);

  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (project) => activeFilter === "ALL" || project.cohort === activeFilter,
      ),
    [activeFilter],
  );

  const activeProject = visibleProjects[activeIndex] ?? visibleProjects[0];

  useEffect(() => {
    const projectsSection = sectionRef.current;
    if (!projectsSection) return;

    const page = projectsSection.closest<HTMLElement>(`.${styles.page}`);
    if (!page) return;

    let animationFrame = 0;
    let previousTheme: "light" | "dark" | null = null;

    const updateTheme = () => {
      animationFrame = 0;
      const nextTheme =
        projectsSection.getBoundingClientRect().top <= window.innerHeight * 0.62
          ? "dark"
          : "light";

      if (nextTheme === previousTheme) return;
      previousTheme = nextTheme;
      page.dataset.projectTheme = nextTheme;
    };

    const scheduleUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateTheme);
    };

    updateTheme();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      delete page.dataset.projectTheme;
    };
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    const cards = cardRefs.current.slice(0, visibleProjects.length).filter(Boolean) as HTMLElement[];

    if (!rail || cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        const railCenter = rail.getBoundingClientRect().left + rail.clientWidth / 2;
        const closestCard = cards.reduce((closest, card) => {
          const cardCenter = card.getBoundingClientRect().left + card.clientWidth / 2;
          const closestCenter = closest.getBoundingClientRect().left + closest.clientWidth / 2;
          return Math.abs(cardCenter - railCenter) < Math.abs(closestCenter - railCenter)
            ? card
            : closest;
        });

        const nextIndex = Number(closestCard.dataset.projectIndex);
        if (!Number.isInteger(nextIndex)) return;

        const pendingIndex = pendingIndexRef.current;
        if (pendingIndex !== null && nextIndex !== pendingIndex) return;
        if (pendingIndex === nextIndex) pendingIndexRef.current = null;
        if (activeIndexRef.current === nextIndex) return;

        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      },
      { root: rail, threshold: [0.4, 0.55, 0.7, 0.85] },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [activeFilter, visibleProjects.length]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let wheelAnimationFrame = 0;
    let wheelReleaseTimer = 0;
    let gestureLocked = false;
    let animationFinished = true;

    const scheduleGestureRelease = () => {
      window.clearTimeout(wheelReleaseTimer);
      wheelReleaseTimer = window.setTimeout(() => {
        if (animationFinished) gestureLocked = false;
      }, 160);
    };

    const translateWheelToRail = (event: globalThis.WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (Math.abs(event.deltaY) < 4) return;

      if (gestureLocked) {
        event.preventDefault();
        scheduleGestureRelease();
        return;
      }

      const direction = event.deltaY > 0 ? 1 : -1;
      const nextIndex = Math.min(
        Math.max(activeIndexRef.current + direction, 0),
        visibleProjects.length - 1,
      );

      if (nextIndex === activeIndexRef.current) return;

      const targetCard = cardRefs.current[nextIndex];
      if (!targetCard) return;

      event.preventDefault();
      gestureLocked = true;
      animationFinished = false;
      pendingIndexRef.current = nextIndex;
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);

      const maxScroll = rail.scrollWidth - rail.clientWidth;
      const targetScrollLeft = Math.min(
        Math.max(targetCard.offsetLeft - (rail.clientWidth - targetCard.offsetWidth) / 2, 0),
        maxScroll,
      );

      if (prefersReducedMotion()) {
        rail.scrollLeft = targetScrollLeft;
        animationFinished = true;
        scheduleGestureRelease();
        return;
      }

      const startScrollLeft = rail.scrollLeft;
      const startTime = performance.now();
      const duration = 520;
      rail.dataset.wheelScrolling = "true";
      const animateToProject = (time: number) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        rail.scrollLeft = startScrollLeft + (targetScrollLeft - startScrollLeft) * easedProgress;

        if (progress < 1) {
          wheelAnimationFrame = window.requestAnimationFrame(animateToProject);
          return;
        }

        rail.scrollLeft = targetScrollLeft;
        wheelAnimationFrame = 0;
        animationFinished = true;
        delete rail.dataset.wheelScrolling;
        scheduleGestureRelease();
      };

      wheelAnimationFrame = window.requestAnimationFrame(animateToProject);
    };

    rail.addEventListener("wheel", translateWheelToRail, { passive: false });
    return () => {
      if (wheelAnimationFrame) window.cancelAnimationFrame(wheelAnimationFrame);
      window.clearTimeout(wheelReleaseTimer);
      delete rail.dataset.wheelScrolling;
      rail.removeEventListener("wheel", translateWheelToRail);
    };
  }, [visibleProjects.length]);

  const selectFilter = (filter: string) => {
    setActiveFilter(filter);
    pendingIndexRef.current = 0;
    activeIndexRef.current = 0;
    setActiveIndex(0);

    requestAnimationFrame(() => {
      railRef.current?.scrollTo({
        left: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    });
  };

  const moveToProject = (nextIndex: number) => {
    const boundedIndex = Math.min(Math.max(nextIndex, 0), visibleProjects.length - 1);
    pendingIndexRef.current = boundedIndex;
    activeIndexRef.current = boundedIndex;
    setActiveIndex(boundedIndex);
    cardRefs.current[boundedIndex]?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={styles.projects}
      aria-labelledby="projects-title"
    >
      <div className={styles.sectionFrame}>
        <header className={styles.projectHeader}>
          <h2 id="projects-title">
            한 팀의 문제부터,
            <br />
            <span>작동하는 결과까지.</span>
          </h2>
          <div className={styles.projectHeaderAside}>
            <p>
              각 프로젝트는 해결하려는 문제, 구현한 서비스, 사용한 기술을 하나의 장면에
              담습니다. 옆으로 넘기며 팀마다 다른 선택을 읽어보세요.
            </p>
            <Link className={styles.textLink} href="/projects">
              모든 프로젝트 보기 <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </header>
      </div>

      <div className={styles.projectGallery}>
        <div className={styles.projectGalleryTopbar}>
          <div className={styles.projectFilters} aria-label="프로젝트 기수 필터">
            {filters.map((filter) => {
              const count = projects.filter(
                (project) => filter === "ALL" || project.cohort === filter,
              ).length;

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={activeFilter === filter}
                  onClick={() => selectFilter(filter)}
                >
                  {filter} <span>{String(count).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.projectGalleryControls}>
            <div className={styles.projectProgress} aria-hidden="true">
              {visibleProjects.map((project, index) => (
                <span key={project.title} data-current={index <= activeIndex} />
              ))}
            </div>

          </div>

          <span className={styles.srOnly} aria-live="polite">
            {activeProject?.title} 프로젝트가 중앙에 있습니다.
          </span>
        </div>

        <div
          ref={railRef}
          className={styles.projectRail}
          role="region"
          aria-label="프로젝트 가로 갤러리"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              moveToProject(activeIndex - 1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              moveToProject(activeIndex + 1);
            }
          }}
        >
          {visibleProjects.map((project, index) => {
            return (
              <article
                key={project.title}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                className={styles.projectStory}
                data-project-index={index}
                aria-current={activeIndex === index ? "true" : undefined}
              >
                <figure className={styles.projectStoryMedia}>
                  <Image
                    src={project.image}
                    alt={`${project.title} 프로젝트 화면`}
                    fill
                    sizes="(max-width: 767px) 86vw, (max-width: 1199px) 78vw, 76rem"
                    className={styles.coverImage}
                  />
                </figure>

                <div className={styles.projectStoryCopy}>
                  <div className={styles.projectStoryNarrative}>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className={styles.projectStoryStack}>
                    <ul aria-label={`${project.title} 기술 스택`}>
                      {project.tech.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}
