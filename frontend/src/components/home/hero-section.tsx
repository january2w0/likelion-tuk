"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowDownRight } from "lucide-react";
import { HeroTitle } from "@/components/home/hero-title";
import styles from "@/components/home/home.module.css";

const HeroEffect = dynamic(
  () => import("./hero-effect").then((module) => module.HeroEffect),
  { ssr: false },
);

export function HeroSection() {
  return (
    <div className={styles.heroStage}>
      <section
        id="home-hero"
        className={styles.hero}
        aria-labelledby="hero-title"
      >
        <HeroEffect />
        <div className={styles.heroTopSpacer}>
          <span>LIKELION TUK</span>
          <span>14TH · 2026</span>
          <span>DESIGN · FRONTEND · BACKEND</span>
        </div>

        <div className={styles.heroOrbit} aria-hidden="true">
          <span>BUILD TOGETHER · SHIP TO THE WORLD · </span>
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
              배우는 사람에서
              <br />만드는 사람으로
            </p>
          </div>
          <ul className={styles.heroStats} aria-label="멋쟁이사자처럼 한국공학대학교 핵심 구성">
            <li><strong>03</strong><span>Tracks</span></li>
            <li><strong>01</strong><span>Team</span></li>
            <li><strong>12</strong><span>Months</span></li>
          </ul>
          <a className={styles.scrollCue} href="#about">
            <span>둘러보기</span>
            <ArrowDownRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
