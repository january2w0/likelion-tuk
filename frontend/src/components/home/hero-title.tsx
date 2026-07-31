"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

const heroAccent = "코드로 바꾸는";
const typingFrames = [
  "ㅋ",
  "코",
  "코ㄷ",
  "코드",
  "코드ㄹ",
  "코드로",
  "코드로 ",
  "코드로 ㅂ",
  "코드로 바",
  "코드로 바ㄲ",
  "코드로 바꾸",
  "코드로 바꾸ㄴ",
  "코드로 바꾸느",
  heroAccent,
];

export function HeroTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [typedAccent, setTypedAccent] = useState("");
  const [introStarted, setIntroStarted] = useState(false);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    let started = false;
    let timers: number[] = [];

    const startIntro = () => {
      if (started) return;
      started = true;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setTypedAccent(heroAccent);
        setIntroStarted(true);
        return;
      }

      timers = typingFrames.map((frame, index) => window.setTimeout(
        () => {
          if (index === 0) setIntroStarted(true);
          setTypedAccent(frame);
        },
        120 + index * 70,
      ));
    };

    if (!("IntersectionObserver" in window)) {
      startIntro();
      return () => timers.forEach((timer) => window.clearTimeout(timer));
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      startIntro();
    });
    observer.observe(title);

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <h1
      ref={titleRef}
      id="hero-title"
      className={styles.heroTitle}
      aria-label="상상을 코드로 바꾸는 사람들"
      data-intro-started={introStarted ? "" : undefined}
    >
      <span aria-hidden="true">상상을</span>
      <span
        className={styles.heroTitleAccent}
        data-hero-accent=""
        data-hero-text={heroAccent}
        aria-hidden="true"
      >
        <span className={styles.heroTitleAccentSizer}>{heroAccent}</span>
        <span className={styles.heroTitleTyped}>{typedAccent}</span>
      </span>
      <span aria-hidden="true">사람들</span>
    </h1>
  );
}
