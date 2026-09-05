"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { StorySwitcher } from "@/components/home/story-switcher";
import styles from "@/components/home/home.module.css";

const applicationFormUrl =
  process.env.NEXT_PUBLIC_MEMBER_APPLICATION_FORM_URL ?? "/apply";

const stories = [
  {
    kicker: "LEARN",
    title: "배운 만큼, 직접 만들 수 있도록",
    description:
      "TUK 운영진이 이끄는 주간 세션과 트랙별 스터디에서 기초부터 차근차근 익힙니다. 질문하고 피드백을 나누며 배운 기술을 내 것으로 만듭니다.",
    image: "/images/likelion-official/story-connect-global.png",
  },
  {
    kicker: "BUILD",
    title: "아이디어를, 작동하는 서비스로",
    description:
      "기획·디자인·개발이 한 팀이 되어 문제를 정의하고 해결책을 구현합니다. 아이디어톤과 프로젝트를 거치며 기획부터 배포까지의 흐름을 경험합니다.",
    image: "/images/likelion-official/central-hackathon.png",
  },
  {
    kicker: "CONNECT",
    title: "학교의 경계를 넘어, 더 큰 팀으로",
    description:
      "중앙·연합 해커톤에서 다른 대학의 아기사자들과 만나 새로운 방식으로 협업합니다. 더 넓은 무대의 도전과 피드백이 다음 성장을 이끕니다.",
    image: "/images/likelion-official/lion-partners-day.png",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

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
      const rawProgress = reducedMotion
        ? 1
        : Math.min(1, Math.max(0, (window.scrollY - revealStart) / revealDistance));
      const progress = rawProgress * rawProgress * (3 - 2 * rawProgress);
      if (Math.abs(progress - previousProgress) < 0.001) return;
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
      id="about"
      className={styles.about}
      aria-labelledby="about-title"
    >
      <div ref={revealRef} className={styles.aboutReveal}>
        <div className={styles.sectionFrame}>
          <header className={styles.editorialHeader}>
          <h2 id="about-title">
            좋은 아이디어는
            <br />
            <span>함께일 때</span> 움직입니다.
          </h2>
          <div className={styles.headerAside}>
            <p>
              기술을 배우는 데서 멈추지 않습니다. 기획자, 디자이너, 개발자가
              한 팀이 되어 세상에 필요한 답을 직접 만듭니다.
            </p>
            <a
              className={styles.textLink}
              href={applicationFormUrl}
              target="_blank"
              rel="noreferrer"
            >
              14기 지원하기 <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          </header>

          <StorySwitcher stories={stories} />
        </div>
      </div>
    </section>
  );
}
