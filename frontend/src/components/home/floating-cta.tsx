"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "@/components/home/home.module.css";

const applicationFormUrl =
  process.env.NEXT_PUBLIC_MEMBER_APPLICATION_FORM_URL ?? "/apply";

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isTeamVisible, setIsTeamVisible] = useState(false);
  const [isFooterNear, setIsFooterNear] = useState(false);
  const [isClosingCtaVisible, setIsClosingCtaVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#home-hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(!entry.isIntersecting),
      { threshold: 0.08 },
    );

    observer.observe(hero);

    const team = document.querySelector("#team");
    const teamObserver = new IntersectionObserver(
      ([entry]) => setIsTeamVisible(entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px" },
    );
    if (team) teamObserver.observe(team);

    const footer = document.querySelector("footer");
    const footerObserver = new IntersectionObserver(
      ([entry]) => setIsFooterNear(entry.isIntersecting),
      { rootMargin: "0px 0px 120px 0px" },
    );
    if (footer) footerObserver.observe(footer);

    const closingCta = document.querySelector("#closing-cta");
    const closingCtaObserver = new IntersectionObserver(
      ([entry]) => setIsClosingCtaVisible(entry.isIntersecting),
      { threshold: 0.18 },
    );
    if (closingCta) closingCtaObserver.observe(closingCta);

    return () => {
      observer.disconnect();
      teamObserver.disconnect();
      footerObserver.disconnect();
      closingCtaObserver.disconnect();
    };
  }, []);

  return (
    <a
      href={applicationFormUrl}
      target="_blank"
      rel="noreferrer"
      className={styles.floatingCta}
      data-visible={isVisible && !isFooterNear && !isClosingCtaVisible}
      data-team-visible={isTeamVisible}
      aria-hidden={!isVisible || isFooterNear || isClosingCtaVisible}
      tabIndex={isVisible && !isFooterNear && !isClosingCtaVisible ? 0 : -1}
    >
      <span>14기 지원하기</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
