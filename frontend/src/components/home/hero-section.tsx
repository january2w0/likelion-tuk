"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, type MouseEvent } from "react";
import { HeroTitle } from "@/components/home/hero-title";
import styles from "@/components/home/home.module.css";

const HeroEffect = dynamic(
  () => import("./hero-effect").then((module) => module.HeroEffect),
  { ssr: false },
);

const getDocumentTop = (element: HTMLElement) => {
  let top = 0;
  let current: HTMLElement | null = element;

  while (current) {
    top += current.offsetTop;
    current =
      current.offsetParent instanceof HTMLElement
        ? current.offsetParent
        : null;
  }

  return top;
};

const easeInOutCubic = (progress: number) =>
  progress < 0.5
    ? 4 * progress ** 3
    : 1 - (-2 * progress + 2) ** 3 / 2;

export function HeroSection() {
  const animationFrameRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    },
    [],
  );

  const scrollToAbout = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const about = document.querySelector<HTMLElement>("#about");
    const reveal = about?.querySelector<HTMLElement>(
      `.${styles.aboutReveal}`,
    );
    if (!reveal) return;

    event.preventDefault();

    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    const siteHeader = document.querySelector<HTMLElement>("body > header");
    const headerHeight = siteHeader?.getBoundingClientRect().height ?? 0;
    const arrivalNudge = 64;
    const maxScrollTop = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    const destination = Math.min(
      maxScrollTop,
      Math.max(0, getDocumentTop(reveal) - headerHeight + arrivalNudge),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const startTop = window.scrollY;
    const distance = destination - startTop;

    if (window.location.hash !== "#about") {
      window.history.pushState(null, "", "#about");
    }

    if (reducedMotion || Math.abs(distance) <= 1) {
      window.scrollTo({ top: destination, behavior: "instant" });
      return;
    }

    const startedAt = performance.now();
    const duration = Math.min(
      1400,
      Math.max(1100, Math.abs(distance) * 0.85),
    );

    const animateScroll = (time: number) => {
      const progress = Math.min(1, (time - startedAt) / duration);
      const nextTop = startTop + distance * easeInOutCubic(progress);

      window.scrollTo({ top: nextTop, behavior: "instant" });

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animateScroll);
      } else {
        animationFrameRef.current = null;
      }
    };

    animationFrameRef.current = requestAnimationFrame(animateScroll);
  };

  return (
    <div className={styles.heroStage}>
      <section
        id="home-hero"
        className={styles.hero}
        aria-labelledby="hero-title"
      >
        <HeroEffect />
        <div className={styles.heroTopSpacer} aria-hidden="true">
          &nbsp;
        </div>

        <HeroTitle />

        <div className={styles.heroBottom}>
          <div className={styles.heroBrand}>
            <Image
              src="/likelion_logo1.png"
              alt=""
              width={42}
              height={42}
              className={styles.heroLogo}
              priority
            />
            <p>
              멋쟁이사자처럼
              <br />
              한국공학대학교
            </p>
          </div>
          <a
            className={styles.scrollCue}
            href="#about"
            onClick={scrollToAbout}
          >
            <span>소개 보기</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
    </div>
  );
}
