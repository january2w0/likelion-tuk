"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTitleReveal } from "@/components/home/use-title-reveal";
import { StorySwitcher } from "@/components/home/story-switcher";
import { Button } from "@/components/ui/button";
import styles from "@/components/home/home.module.css";

const applicationFormUrl =
  process.env.NEXT_PUBLIC_MEMBER_APPLICATION_FORM_URL ?? "/apply";

const stories = [
  {
    kicker: "LEARN",
    title: "궁금한 건 묻고, 배운 건 써보며",
    description:
      "주간 세션과 트랙별 스터디에서 기초를 익히고 직접 실습합니다. 혼자 막히던 부분도 운영진과 동료들에게 질문하고 피드백을 나누며 풀어갑니다.",
    image: "/images/likelion-official/story-connect-global.png",
  },
  {
    kicker: "BUILD",
    title: "서로 다른 역할로, 하나의 팀에서",
    description:
      "기획·디자인·개발을 맡은 동료들과 의견을 맞추고 각자의 작업을 연결합니다. 기획부터 배포까지 함께하며 팀으로 일하는 과정을 경험합니다.",
    image: "/images/likelion-official/central-hackathon.png",
  },
  {
    kicker: "CONNECT",
    title: "우리 학교 밖에서도 만나는 동료들",
    description:
      "중앙·연합 해커톤에서 다른 대학의 아기사자들과 교류합니다. 서로의 작업을 살펴보고 다양한 생각과 경험을 나누며 배울 기회를 넓힙니다.",
    image: "/images/likelion-official/lion-partners-day.png",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const titleRef = useTitleReveal();

  useEffect(() => {
    const section = sectionRef.current;
    const reveal = revealRef.current;
    if (!section || !reveal) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let sectionTop = 0;
    let revealStart = 0;
    let revealDistance = 1;
    let previousProgress = -1;

    const measure = () => {
      sectionTop = window.scrollY + section.getBoundingClientRect().top;
      revealStart = sectionTop - window.innerHeight * 0.92;
      revealDistance = Math.max(1, window.innerHeight * 0.84);
    };

    const update = () => {
      // Layout can move after fonts, images, or preceding sections settle.
      measure();
      const rawProgress = reducedMotion
        ? 1
        : Math.min(1, Math.max(0, (window.scrollY - revealStart) / revealDistance));
      const progress = rawProgress * rawProgress * (3 - 2 * rawProgress);
      // Always commit exact endpoints so a subpixel scale cannot expose the backdrop.
      if (progress === previousProgress) return;
      if (progress > 0 && progress < 1 && Math.abs(progress - previousProgress) < 0.001) return;
      previousProgress = progress;

      const scale = 0.76 + progress * 0.24;
      const radius = (1 - progress) * 2.75;
      reveal.style.transform = `translate3d(0, 0, 0) scale(${scale})`;
      reveal.style.borderRadius = `${radius}rem`;
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    const layoutObserver = new ResizeObserver(scheduleUpdate);
    layoutObserver.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      layoutObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);



  return (
    <section
      ref={sectionRef}
      id="about"
      className={styles.about}
      aria-labelledby="about-title"
    >
      <div ref={revealRef} className={styles.aboutReveal}>
        <div className={styles.sectionFrame}>
          <header className={styles.editorialHeader}>
          <h2 ref={titleRef} id="about-title" className={styles.aboutTitle}>
            <span className={styles.aboutTitleLine}>좋은 아이디어는</span>
            <span className={styles.aboutTitleLine}>함께일 때 움직입니다</span>
          </h2>
          <div className={styles.headerAside}>
            <Button
              nativeButton={false}
              render={
                <a
                  href={applicationFormUrl}
                  target="_blank"
                  rel="noreferrer"
                />
              }
              variant="outline"
              size="touch"
              className={styles.aboutApplyButton}
            >
              14기 지원하기 <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
          </header>

          <StorySwitcher stories={stories} />
        </div>
      </div>
    </section>
  );
}
