"use client";

import { useEffect, useRef } from "react";

/** Replay on downward entry; keep the title readable when scrolling back up. */
export function useTitleReveal() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      title.dataset.visible = "true";
      return;
    }

    let animationFrame = 0;
    let instantFrame = 0;
    let previousScrollY = window.scrollY;
    let hasPlayedOnCurrentPass = false;

    const showImmediately = () => {
      title.dataset.instant = "true";
      title.dataset.visible = "true";
      hasPlayedOnCurrentPass = true;
      window.cancelAnimationFrame(instantFrame);
      instantFrame = window.requestAnimationFrame(() => {
        delete title.dataset.instant;
      });
    };

    const updateVisibility = () => {
      animationFrame = 0;
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > previousScrollY + 1;
      const scrollingUp = currentScrollY < previousScrollY - 1;
      previousScrollY = currentScrollY;
      const bounds = title.getBoundingClientRect();
      const reachedDownwardTrigger =
        bounds.top < window.innerHeight * 0.74 && bounds.bottom > window.innerHeight * 0.08;
      const isFullyBelowViewport = bounds.top > window.innerHeight * 1.02;

      if (isFullyBelowViewport) {
        hasPlayedOnCurrentPass = false;
        delete title.dataset.instant;
        delete title.dataset.visible;
        return;
      }

      if (scrollingDown && reachedDownwardTrigger && !hasPlayedOnCurrentPass) {
        delete title.dataset.instant;
        title.dataset.visible = "true";
        hasPlayedOnCurrentPass = true;
        return;
      }

      if (scrollingUp && bounds.bottom > 0 && bounds.top < window.innerHeight) {
        if (title.dataset.visible !== "true") showImmediately();
      }
    };
    const scheduleVisibility = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateVisibility);
    };
    const initialBounds = title.getBoundingClientRect();
    if (initialBounds.top < window.innerHeight && initialBounds.bottom > 0) {
      showImmediately();
    } else {
      updateVisibility();
    }
    window.addEventListener("scroll", scheduleVisibility, { passive: true });
    window.addEventListener("resize", scheduleVisibility, { passive: true });
    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(instantFrame);
      window.removeEventListener("scroll", scheduleVisibility);
      window.removeEventListener("resize", scheduleVisibility);
    };
  }, []);

  return titleRef;
}
