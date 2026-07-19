"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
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

const cardVariants = [
  "projectCardWide",
  "projectCardTall",
  "projectCardStandard",
] as const;

export function ProjectsPreviewSection() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (project) => activeFilter === "ALL" || project.cohort === activeFilter,
      ),
    [activeFilter],
  );

  const activeProject = visibleProjects[activeIndex] ?? visibleProjects[0];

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
        if (Number.isInteger(nextIndex)) setActiveIndex(nextIndex);
      },
      { root: rail, threshold: [0.4, 0.55, 0.7, 0.85] },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [activeFilter, visibleProjects.length]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const translateWheelToRail = (event: globalThis.WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const maxScroll = rail.scrollWidth - rail.clientWidth;
      const atStart = rail.scrollLeft <= 0;
      const atEnd = rail.scrollLeft >= maxScroll - 1;

      if ((event.deltaY < 0 && atStart) || (event.deltaY > 0 && atEnd)) return;

      event.preventDefault();
      rail.scrollBy({ left: event.deltaY, behavior: "auto" });
    };

    rail.addEventListener("wheel", translateWheelToRail, { passive: false });
    return () => rail.removeEventListener("wheel", translateWheelToRail);
  }, []);

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const selectFilter = (filter: string) => {
    setActiveFilter(filter);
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
    setActiveIndex(boundedIndex);
    cardRefs.current[boundedIndex]?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <section id="projects" className={styles.projects} aria-labelledby="projects-title">
      <div className={styles.sectionFrame}>
        <header className={styles.projectHeader}>
          <h2 id="projects-title">
            팀마다 다른 문제,
            <br />
            <span>옆으로 이어지는 해결 방식.</span>
          </h2>
          <div className={styles.projectHeaderAside}>
            <p>
              프로젝트가 추가될수록 한 줄의 아카이브가 자연스럽게 확장됩니다. 화면, 문제 정의,
              구현 기술을 한 장면씩 넘기며 확인하세요.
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

          <div className={styles.projectGalleryStatus} aria-live="polite">
            <span>WHEEL · SWIPE · ARROW KEYS</span>
            <strong>
              {String(activeIndex + 1).padStart(2, "0")} / {String(visibleProjects.length).padStart(2, "0")}
            </strong>
            <span className={styles.srOnly}>{activeProject?.title} 프로젝트가 중앙에 있습니다.</span>
          </div>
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
            const projectIndex = projects.findIndex((item) => item.title === project.title);
            const variantClass = styles[cardVariants[index % cardVariants.length]];

            return (
              <article
                key={project.title}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                className={`${styles.projectRailCard} ${variantClass}`}
                data-project-index={index}
                aria-current={activeIndex === index ? "true" : undefined}
              >
                <figure className={styles.projectRailMedia}>
                  <Image
                    src={project.image}
                    alt={`${project.title} 프로젝트 화면`}
                    fill
                    sizes="(max-width: 640px) 84vw, (max-width: 960px) 62vw, 48vw"
                    className={styles.coverImage}
                  />
                  <figcaption>
                    <span>CASE {String(projectIndex + 1).padStart(2, "0")}</span>
                    <span>{project.cohort} · LIKELION TUK</span>
                  </figcaption>
                </figure>

                <div className={styles.projectRailCopy}>
                  <div className={styles.projectRailHeading}>
                    <div>
                      <span>{project.category}</span>
                      <h3>{project.title}</h3>
                    </div>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p>{project.description}</p>
                  <ul aria-label={`${project.title} 기술 스택`}>
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}

          <Link className={styles.projectArchiveEnd} href="/projects">
            <span>ARCHIVE CONTINUES</span>
            <strong>다음 프로젝트가 이 흐름에 이어집니다.</strong>
            <span>
              전체 아카이브 열기 <ArrowUpRight aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className={styles.projectGalleryControls}>
          <div className={styles.projectProgress} aria-hidden="true">
            {visibleProjects.map((project, index) => (
              <span key={project.title} data-current={index <= activeIndex} />
            ))}
          </div>

          <div className={styles.projectArrowControls} aria-label="프로젝트 이동">
            <button
              type="button"
              onClick={() => moveToProject(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="이전 프로젝트"
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => moveToProject(activeIndex + 1)}
              disabled={activeIndex === visibleProjects.length - 1}
              aria-label="다음 프로젝트"
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
