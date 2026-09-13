"use client";

import { useEffect, useRef } from "react";
import { TrackGrid } from "@/components/home/track-grid";
import styles from "@/components/home/home.module.css";

const tracks = [
  {
    code: "PD",
    name: "기획 · 디자인",
    description: "사용자의 문제를 발견하고 제품의 방향을 세운 뒤, 관찰과 프로토타이핑을 통해 사용하기 좋은 경험으로 구체화합니다.",
    skills: ["Research", "Strategy", "UX/UI", "Figma"],
    href: "/docs/product-strategy",
  },
  {
    code: "FE",
    name: "프론트엔드",
    description: "디자인과 데이터를 연결해 빠르고 안정적인 사용자 인터페이스를 구현합니다.",
    skills: ["React", "Next.js", "TypeScript"],
    href: "/docs/html-css",
  },
  {
    code: "BE",
    name: "백엔드",
    description: "서비스의 데이터와 비즈니스 로직을 안전하게 지탱하는 서버 구조를 설계합니다.",
    skills: ["API", "Database", "Cloud"],
    href: "/docs/django",
  },
];

export function TracksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const reveal = revealRef.current;
    if (!section || !reveal) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let exitStart = 0;
    let exitDistance = 1;
    let previousProgress = -1;

    const measure = () => {
      const sectionTop = window.scrollY + section.getBoundingClientRect().top;
      const revealBottom = sectionTop + reveal.offsetTop + reveal.offsetHeight;
      exitStart = revealBottom - window.innerHeight * 0.92;
      exitDistance = Math.max(1, window.innerHeight * 0.84);
    };

    const update = () => {
      // Layout can move after fonts, images, or preceding sections settle.
      measure();
      const rawProgress = reducedMotion
        ? 0
        : Math.min(1, Math.max(0, (window.scrollY - exitStart) / exitDistance));
      const progress = rawProgress * rawProgress * (3 - 2 * rawProgress);
      // Always commit exact endpoints so a subpixel scale cannot expose the backdrop.
      if (progress === previousProgress) return;
      if (progress > 0 && progress < 1 && Math.abs(progress - previousProgress) < 0.001) return;
      previousProgress = progress;

      const scale = 1 - progress * 0.24;
      const lift = progress * -0.75;
      const radius = progress * 2.75;
      reveal.style.transform = `translate3d(0, ${lift}rem, 0) scale(${scale})`;
      reveal.style.borderRadius = `${radius}rem`;
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    const handleResize = scheduleUpdate;

    update();
    const layoutObserver = new ResizeObserver(scheduleUpdate);
    layoutObserver.observe(document.body);
    layoutObserver.observe(reveal);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      layoutObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      title
        .querySelectorAll<HTMLElement>(`.${styles.trackTitleSegment}`)
        .forEach((segment) => segment.style.setProperty("--segment-progress", "1"));
      return;
    }

    let animationFrame = 0;
    const segments = Array.from(
      title.querySelectorAll<HTMLElement>(`.${styles.trackTitleSegment}`),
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
      id="tracks"
      className={styles.tracks}
      aria-labelledby="tracks-title"
    >
      <div ref={revealRef} className={styles.tracksReveal}>
        <div className={styles.sectionFrame}>
          <header className={styles.trackHeader}>
            <h2 ref={titleRef} id="tracks-title">
              <span className={styles.trackTitleLine}>
                <span className={styles.trackTitleSegment}>기획부터 개발까지</span>
                <span className={`${styles.trackTitleSegment} ${styles.trackTitleAccent}`}>
                  관심 있는 분야를 깊이 있게
                </span>
              </span>
            </h2>
          </header>

          <TrackGrid tracks={tracks} />
        </div>
      </div>
    </section>
  );
}
