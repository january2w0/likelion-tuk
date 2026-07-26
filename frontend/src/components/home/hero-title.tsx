"use client";

import { useEffect, useState } from "react";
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
  const [typedAccent, setTypedAccent] = useState("");
  const [introStarted, setIntroStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(() => {
        setTypedAccent(heroAccent);
        setIntroStarted(true);
      }, 0);
      return () => window.clearTimeout(timer);
    }

    const timers = typingFrames.map((frame, index) => (
      window.setTimeout(
        () => {
          if (index === 0) setIntroStarted(true);
          setTypedAccent(frame);
        },
        120 + index * 70,
      )
    ));

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <h1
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
