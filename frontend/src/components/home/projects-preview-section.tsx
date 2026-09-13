"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  ProjectGallery,
  type ProjectGalleryItem,
} from "@/components/home/project-gallery";
import styles from "@/components/home/home.module.css";

export function ProjectsPreviewSection({ projects }: { projects: readonly ProjectGalleryItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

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
        projectsSection.getBoundingClientRect().top <= window.innerHeight * 0.88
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
    const title = titleRef.current;
    if (!title) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      title
        .querySelectorAll<HTMLElement>(`.${styles.projectTitleSegment}`)
        .forEach((segment) => segment.style.setProperty("--segment-progress", "1"));
      return;
    }

    let animationFrame = 0;
    const segments = Array.from(
      title.querySelectorAll<HTMLElement>(`.${styles.projectTitleSegment}`),
    );

    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const ease = (value: number) => value * value * (3 - 2 * value);
    const updateReveal = () => {
      animationFrame = 0;
      const bounds = title.getBoundingClientRect();
      const revealStart = window.innerHeight * 0.88;
      const firstSegmentRevealStart = window.innerHeight * 0.96;
      const revealDistance = window.innerHeight * 0.44;
      const progress = clamp((revealStart - bounds.top) / revealDistance);
      const firstSegmentProgress = clamp(
        (firstSegmentRevealStart - bounds.top) / revealDistance,
      );
      const segmentProgress = [
        clamp(firstSegmentProgress / 0.46),
        clamp((progress - 0.66) / 0.34),
      ].map(ease);

      segments.forEach((segment, index) => {
        segment.style.setProperty(
          "--segment-progress",
          `${segmentProgress[index] ?? progress}`,
        );
      });
    };
    const scheduleReveal = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateReveal);
    };

    updateReveal();
    window.addEventListener("scroll", scheduleReveal, { passive: true });
    window.addEventListener("resize", scheduleReveal, { passive: true });
    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleReveal);
      window.removeEventListener("resize", scheduleReveal);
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
          <h2 ref={titleRef} id="projects-title">
            <span className={styles.projectTitleLine}>
              <span className={styles.projectTitleSegment}>
                우리의 아이디어로
              </span>{" "}
              <span
                className={`${styles.projectTitleSegment} ${styles.projectTitleAccent}`}
              >
                직접 만든 프로젝트
              </span>
            </span>
          </h2>
        </header>
      </div>

      <ProjectGallery projects={projects} />

      <div className={`${styles.sectionFrame} ${styles.projectFooter}`}>
        <Button
          nativeButton={false}
          render={<Link href="/projects" />}
          variant="secondary"
          size="touch"
        >
          모든 프로젝트 보기 <ArrowUpRight aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
