"use client";

import { useEffect, useId, useRef, useState } from "react";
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
  const lightId = useId();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const typedRef = useRef<HTMLSpanElement>(null);
  const baselineRef = useRef<HTMLSpanElement>(null);
  const lightRef = useRef<SVGTextElement>(null);
  const [typedAccent, setTypedAccent] = useState("");
  const [introStarted, setIntroStarted] = useState(false);

  useEffect(() => {
    const typed = typedRef.current;
    const baseline = baselineRef.current;
    const light = lightRef.current;
    if (!typed || !baseline || !light) return;

    const alignLight = () => {
      light.setAttribute("y", String(
        baseline.getBoundingClientRect().top - typed.getBoundingClientRect().top,
      ));
    };
    const observer = new ResizeObserver(alignLight);
    observer.observe(typed);
    document.fonts.addEventListener("loadingdone", alignLight);
    alignLight();
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", alignLight);
    };
  }, []);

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
        <span ref={typedRef} className={styles.heroTitleTyped}>
          {typedAccent}<span ref={baselineRef} className={styles.heroBaseline} />
        </span>
        <svg className={styles.heroOutlineLight} aria-hidden="true">
          <defs>
            <linearGradient id={`${lightId}-color`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="var(--sys-brand-accent)" />
              <stop offset="1" stopColor="var(--sys-brand-bold)" />
            </linearGradient>
            <radialGradient id={`${lightId}-falloff`}>
              <stop stopColor="white" stopOpacity="0.9" />
              <stop offset="0.45" stopColor="white" stopOpacity="0.45" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id={`${lightId}-waves`} maskUnits="userSpaceOnUse" x="-10%" y="-50%" width="120%" height="200%">
              {[
                { duration: "12s", begin: "-2s", y: "15%" },
                { duration: "15s", begin: "-8s", y: "85%" },
                { duration: "18s", begin: "-14s", y: "45%" },
              ].map(({ duration, begin, y }) => (
                <ellipse key={duration} cy={y} rx="24%" ry="110%" fill={`url(#${lightId}-falloff)`} stroke="none">
                  <animate attributeName="cx" from="-30%" to="130%" dur={duration} begin={begin} repeatCount="indefinite" />
                </ellipse>
              ))}
            </mask>
          </defs>
          <use href={`#${lightId}-outline`} className={styles.heroOutlineBloom} stroke={`url(#${lightId}-color)`} />
          <text id={`${lightId}-outline`} ref={lightRef} x="0" mask={`url(#${lightId}-waves)`}>{typedAccent}</text>
        </svg>
      </span>
      <span aria-hidden="true">사람들</span>
    </h1>
  );
}
