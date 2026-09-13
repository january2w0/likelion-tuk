"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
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
        <div className={styles.heroTopSpacer} aria-hidden="true">
          &nbsp;
        </div>

        <HeroTitle />

        <div className={styles.heroBottom}>
          <div className={styles.heroBrand} data-hero-bottom-side="">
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
          <div className={styles.heroCenterBrand} aria-hidden="true">
            <Image
              src="/likelion_logo1.png"
              alt=""
              width={42}
              height={42}
              className={styles.heroCenterLogo}
            />
            <span>멋쟁이사자처럼 한국공학대학교</span>
          </div>
          <a
            className={styles.scrollCue}
            href="/design-system"
            data-hero-bottom-side=""
          >
            <span>Design System</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
