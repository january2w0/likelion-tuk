"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./home.module.css";

const tracks = [
  {
    code: "PD",
    name: "기획 · 디자인",
    description: "사용자의 문제를 발견하고 제품의 방향을 세운 뒤, 관찰과 프로토타이핑을 통해 사용하기 좋은 경험으로 구체화합니다.",
    skills: ["Research", "Strategy", "UX/UI", "Figma"],
    href: "/docs/pm",
  },
  {
    code: "FE",
    name: "프론트엔드",
    description: "디자인과 데이터를 연결해 빠르고 안정적인 사용자 인터페이스를 구현합니다.",
    skills: ["React", "Next.js", "TypeScript"],
    href: "/docs/frontend",
  },
  {
    code: "BE",
    name: "백엔드",
    description: "서비스의 데이터와 비즈니스 로직을 안전하게 지탱하는 서버 구조를 설계합니다.",
    skills: ["API", "Database", "Cloud"],
    href: "/docs/backend",
  },
];

export function TracksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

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
      const rawProgress = reducedMotion
        ? 0
        : Math.min(1, Math.max(0, (window.scrollY - exitStart) / exitDistance));
      const progress = rawProgress * rawProgress * (3 - 2 * rawProgress);
      if (Math.abs(progress - previousProgress) < 0.001) return;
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

    const handleResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        measure();
        update();
      });
    };

    measure();
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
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
            <h2 id="tracks-title">
              서로 다른 전문성,
              <br />
              <span>하나의 제품.</span>
            </h2>
            <p>
              세 개의 트랙은 따로 배우고 함께 만듭니다. 역할의 경계를 이해하는
              사람이 더 좋은 협업을 시작할 수 있으니까요.
            </p>
          </header>

          <div className={styles.trackGrid}>
            {tracks.map((track, index) => (
              <article
                key={track.code}
                className={styles.trackCard}
                style={{ "--track-index": index } as React.CSSProperties}
              >
                <div className={styles.trackGlyph} aria-hidden="true">
                  {track.code}
                </div>
                <h3>{track.name}</h3>
                <p>{track.description}</p>
                <ul className={styles.trackSkills} aria-label={`${track.name} 주요 학습 영역`}>
                  {track.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                <Link href={track.href} aria-label={`${track.name} 트랙 자세히 보기`}>
                  커리큘럼 보기 <ArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
