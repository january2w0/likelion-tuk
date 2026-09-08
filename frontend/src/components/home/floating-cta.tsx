"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "@/components/home/home.module.css";

const applicationFormUrl =
  process.env.NEXT_PUBLIC_MEMBER_APPLICATION_FORM_URL ?? "/apply";

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isTeamVisible, setIsTeamVisible] = useState(false);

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

    return () => {
      observer.disconnect();
      teamObserver.disconnect();
    };
  }, []);

  return (
    <a
      href={applicationFormUrl}
      target="_blank"
      rel="noreferrer"
      className={styles.floatingCta}
      data-visible={isVisible}
      data-team-visible={isTeamVisible}
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
    >
      <span>14기 지원하기</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
