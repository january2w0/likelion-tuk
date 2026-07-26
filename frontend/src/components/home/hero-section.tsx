"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import type { MouseEvent } from "react";
import { HeroTitle } from "./hero-title";
import styles from "./home.module.css";

const HeroEffect = dynamic(
  () => import("./hero-effect").then((module) => module.HeroEffect),
  { ssr: false },
);

export function HeroSection() {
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

    const contentStart =
      reveal.querySelector<HTMLElement>(`.${styles.editorialHeader}`) ?? reveal;
    const siteHeader = document.querySelector<HTMLElement>("body > header");
    const headerHeight = siteHeader?.getBoundingClientRect().height ?? 0;
    const destination =
      window.scrollY +
      contentStart.getBoundingClientRect().top -
      headerHeight -
      16;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const targetTop = headerHeight + 16;

    const correctAlignment = (attempt: number) => {
      const delta = contentStart.getBoundingClientRect().top - targetTop;
      if (Math.abs(delta) <= 1) return;

      if (!reducedMotion && attempt < 2) {
        window.addEventListener(
          "scrollend",
          () => correctAlignment(attempt + 1),
          { once: true },
        );
      }

      window.scrollBy({
        top: delta,
        behavior: reducedMotion || attempt >= 2 ? "auto" : "smooth",
      });
    };

    window.history.pushState(null, "", "#about");
    if (!reducedMotion) {
      window.addEventListener("scrollend", () => correctAlignment(0), {
        once: true,
      });
    }
    window.scrollTo({
      top: Math.max(0, destination),
      behavior: reducedMotion ? "auto" : "smooth",
    });

    if (reducedMotion) correctAlignment(0);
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
