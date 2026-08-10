"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { StorySwitcher } from "@/components/home/story-switcher";
import styles from "@/components/home/home.module.css";

const applicationFormUrl =
  process.env.NEXT_PUBLIC_MEMBER_APPLICATION_FORM_URL ?? "/apply";

const stories = [
  {
    kicker: "MAKE",
    title: "국내 최대 규모 IT 창업 동아리에서 경험하는, 초대형 해커톤",
    description:
      "전국의 아기사자들이 한자리에 모여 2박 3일 동안 아이디어를 실제 서비스로 구현합니다. 짧고 강한 몰입 속에서 기획부터 배포까지 전 과정을 경험합니다.",
    image: "/massive_hackathon.webp",
  },
  {
    kicker: "CONNECT",
    title: "세계를 잇는, 멋대 글로벌 네트워크",
    description:
      "국내를 넘어 다양한 대학의 아기사자들과 교류하며 시야를 확장합니다. 서로 다른 배경과 기술을 연결해 더 큰 프로젝트를 시작합니다.",
    image: "/global_network.webp",
  },
  {
    kicker: "GROW",
    title: "연합 행사로 더 넓은 네트워킹, 더 큰 성장까지",
    description:
      "연합 해커톤과 네트워킹에서 다른 시선을 만나고, 팀으로 문제를 풀어냅니다. 함께 만든 결과가 다음 도전의 기준이 됩니다.",
    image: "/hackathon_event.webp",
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
