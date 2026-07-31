"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ProjectGallery } from "@/components/home/project-gallery";
import styles from "@/components/home/home.module.css";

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

export function ProjectsPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);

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

      <ProjectGallery projects={projects} />
    </section>
  );
}
