"use client";

import { useEffect, useRef } from "react";
import styles from "./home.module.css";

type Particle = {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  seed: number;
  order: number;
  size: number;
};

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export function HeroEffect() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const section = root?.closest<HTMLElement>("section");
    const accentLine = section?.querySelector<HTMLElement>("[data-hero-accent]");
    if (!root || !canvas || !section || !accentLine) return;

    const context = canvas.getContext("2d");
    const sampler = document.createElement("canvas");
    const sampleContext = sampler.getContext("2d", { willReadFrequently: true });
    if (!context || !sampleContext) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: 0, targetActive: 0 };
    const startedAt = performance.now();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let scrollProgress = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let visible = true;
    let disposed = false;
    let previousTime = startedAt;

    const rebuildParticles = () => {
      const sectionBounds = section.getBoundingClientRect();
      const lineBounds = accentLine.getBoundingClientRect();
      const computed = getComputedStyle(accentLine);
      const localLeft = lineBounds.left - sectionBounds.left;
      const localTop = lineBounds.top - sectionBounds.top;

      sampler.width = Math.max(1, Math.round(width));
      sampler.height = Math.max(1, Math.round(height));
      sampleContext.clearRect(0, 0, width, height);
      sampleContext.fillStyle = "#fff";
      sampleContext.font = `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
      sampleContext.textAlign = "left";
      sampleContext.textBaseline = "middle";
      if ("letterSpacing" in sampleContext) sampleContext.letterSpacing = computed.letterSpacing;
      sampleContext.fillText(accentLine.textContent ?? "", localLeft, localTop + lineBounds.height * 0.49);

      const pixels = sampleContext.getImageData(0, 0, sampler.width, sampler.height).data;
      const step = 4;
      const points: Array<{ x: number; y: number }> = [];
      for (let y = Math.max(0, Math.floor(localTop)); y < Math.min(height, Math.ceil(localTop + lineBounds.height)); y += step) {
        for (let x = Math.max(0, Math.floor(localLeft)); x < Math.min(width, Math.ceil(localLeft + lineBounds.width)); x += step) {
          if (pixels[(Math.floor(y) * sampler.width + Math.floor(x)) * 4 + 3] > 80) points.push({ x, y });
        }
      }

      const limit = width < 720 ? 1100 : 2400;
      const stride = Math.max(1, Math.ceil(points.length / limit));
      const selected = points.filter((_, index) => index % stride === 0);
      const centerX = localLeft + lineBounds.width / 2;
      const centerY = localTop + lineBounds.height / 2;

      particles = selected.map((point, index) => {
        const seed = seededRandom(index + 17);
        const angle = seed * Math.PI * 2;
        const radius = Math.max(width, height) * (0.28 + seededRandom(index + 91) * 0.4);
        return {
          homeX: point.x,
          homeY: point.y,
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius * 0.55,
          vx: 0,
          vy: 0,
          seed,
          order: (point.x - localLeft) / Math.max(1, lineBounds.width),
          size: 1.35 + seededRandom(index + 203) * 1.45,
        };
      });

      root.style.setProperty("--type-field-left", `${localLeft}px`);
      root.style.setProperty("--type-field-top", `${localTop}px`);
      root.style.setProperty("--type-field-width", `${lineBounds.width}px`);
      root.style.setProperty("--type-field-height", `${lineBounds.height}px`);
    };

    const resize = () => {
      const bounds = section.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildParticles();
    };

    const handlePointer = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== "mouse") return;
      const bounds = section.getBoundingClientRect();
      const inside = event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      pointer.targetActive = inside ? 1 : 0;
      if (!inside) return;
      pointer.targetX = event.clientX - bounds.left;
      pointer.targetY = event.clientY - bounds.top;
    };

    const handleScroll = () => {
      const bounds = section.getBoundingClientRect();
      scrollProgress = Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height * 0.78)));
      section.style.setProperty("--hero-shift-a", reducedMotion ? "0px" : `${scrollProgress * -42}px`);
      section.style.setProperty("--hero-shift-b", reducedMotion ? "0px" : `${scrollProgress * 18}px`);
      section.style.setProperty("--hero-shift-c", reducedMotion ? "0px" : `${scrollProgress * 58}px`);
      section.style.setProperty("--hero-scroll-y", reducedMotion ? "0px" : `${scrollProgress * -34}px`);
    };

    const draw = (now: number) => {
      if (disposed) return;
      const time = reducedMotion ? 3 : (now - startedAt) / 1000;
      const delta = Math.min(2, Math.max(0.35, (now - previousTime) / 16.667));
      previousTime = now;
      pointer.active += (pointer.targetActive - pointer.active) * 0.08;
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      const scan = (time * 0.16) % 1;
      const assembly = Math.min(1, time / 2.2);
      const centerX = width * 0.54;
      const centerY = height * 0.47;

      context.clearRect(0, 0, width, height);
      context.save();
      context.globalCompositeOperation = "lighter";

      particles.forEach((particle, index) => {
        const localAssembly = reducedMotion ? 1 : Math.min(1, Math.max(0, (assembly * 1.28 - particle.order * 0.28)));
        const easedAssembly = 1 - Math.pow(1 - localAssembly, 3);
        const outX = particle.homeX - centerX;
        const outY = particle.homeY - centerY;
        const burst = scrollProgress * (0.75 + particle.seed * 1.5);
        const targetX = particle.homeX + outX * burst + Math.cos(particle.seed * 24) * scrollProgress * 80;
        const targetY = particle.homeY + outY * burst + Math.sin(particle.seed * 31) * scrollProgress * 80 - scrollProgress * 42;
        const spring = (0.016 + easedAssembly * 0.038) * delta;

        particle.vx += (targetX - particle.x) * spring;
        particle.vy += (targetY - particle.y) * spring;

        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (pointer.active > 0.01 && distance < 126 && distance > 0.1) {
          const force = (1 - distance / 126) ** 2 * 3.8 * pointer.active * delta;
          particle.vx += (dx / distance) * force;
          particle.vy += (dy / distance) * force;
        }

        particle.vx *= Math.pow(0.86, delta);
        particle.vy *= Math.pow(0.86, delta);
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        const scanDistance = Math.abs(particle.order - scan);
        const pulse = Math.max(0, 1 - scanDistance / 0.085);
        const speed = Math.min(1, Math.hypot(particle.vx, particle.vy) / 8);
        const alpha = (0.46 + particle.seed * 0.34 + pulse * 0.34) * easedAssembly * (1 - scrollProgress * 0.92);
        const length = particle.size * (1.3 + pulse * 3.4 + speed * 2.2);

        context.globalAlpha = alpha;
        context.fillStyle = pulse > 0.34 || index % 23 === 0 ? "#eef9ff" : "#73caff";
        context.fillRect(particle.x - length / 2, particle.y - particle.size / 2, length, particle.size);

        if (speed > 0.28) {
          context.globalAlpha = alpha * 0.24;
          context.strokeStyle = "#73caff";
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(particle.x - particle.vx * 2.4, particle.y - particle.vy * 2.4);
          context.stroke();
        }
      });

      context.restore();
      root.style.setProperty("--type-scan", `${scan * 100}%`);
      root.style.setProperty("--field-opacity", `${1 - scrollProgress * 0.94}`);

      if (!reducedMotion && visible) frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion) {
        cancelAnimationFrame(frame);
        previousTime = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });

    resize();
    handleScroll();
    observer.observe(section);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointer, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    void document.fonts.ready.then(() => {
      if (!disposed) resize();
    });
    draw(performance.now());

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.heroEffect} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.heroEffectCanvas} />
      <div className={styles.heroTypeGlow} />
      <div className={styles.heroEffectReadout}>
        <span>PARTICLE TYPE / 14</span>
        <strong>IMAGINATION → CODE</strong>
      </div>
    </div>
  );
}
