import Image from "next/image";
import { HeroEffect } from "./hero-effect";
import styles from "./home.module.css";

const heroLines = ["상상을", "코드로 바꾸는", "사람들."];

export function HeroSection() {
  return (
    <section
      id="home-hero"
      className={styles.hero}
      aria-labelledby="hero-title"
    >
      <HeroEffect />
      <div className={styles.heroGrid} aria-hidden="true" />

      <div className={styles.heroTopline}>
        <span>LIKELION · TUK</span>
        <span>14TH · 2026</span>
      </div>

      <h1 id="hero-title" className={styles.heroTitle}>
        {heroLines.map((line, index) => (
          <span
            key={line}
            className={index === 1 ? styles.heroTitleAccent : undefined}
            data-hero-accent={index === 1 ? "" : undefined}
            style={{ "--line-index": index } as React.CSSProperties}
          >
            {line}
          </span>
        ))}
      </h1>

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
        <p className={styles.heroStatement}>
          우리의 코드가 답이 되는 순간
          <br />
          함께 만들고, 끝까지 완성합니다.
        </p>
        <a className={styles.scrollCue} href="#about">
          <span>소개 보기</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
