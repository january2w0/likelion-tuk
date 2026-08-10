"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  ProjectGallery,
  type ProjectGalleryItem,
} from "@/components/home/project-gallery";
import styles from "@/components/home/home.module.css";

export function ProjectsPreviewSection({ projects }: { projects: readonly ProjectGalleryItem[] }) {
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
