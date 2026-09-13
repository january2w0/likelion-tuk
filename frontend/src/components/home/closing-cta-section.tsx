"use client";

import Link from "next/link";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { useTitleReveal } from "@/components/home/use-title-reveal";
import { Button } from "@/components/ui/button";
import styles from "@/components/home/home.module.css";

const applicationFormUrl =
  process.env.NEXT_PUBLIC_MEMBER_APPLICATION_FORM_URL ?? "/apply";

export function ClosingCtaSection() {
  const titleRef = useTitleReveal();
  const offsets = useRef(new Map<SVGSVGElement, { x: number; y: number }>());
  const drag = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    x: number;
    y: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  } | null>(null);

  const startDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || drag.current) return;
    const element = event.currentTarget;
    const canvas = element.parentElement;
    if (!canvas) return;
    event.preventDefault();
    const bounds = element.getBoundingClientRect();
    const area = canvas.getBoundingClientRect();
    const offset = offsets.current.get(element) ?? { x: 0, y: 0 };
    // Keep a reachable portion of each illustration inside the CTA.
    const visibleEdge = 64;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      ...offset,
      minX: offset.x + area.left + visibleEdge - bounds.right,
      maxX: offset.x + area.right - visibleEdge - bounds.left,
      minY: offset.y + area.top + visibleEdge - bounds.bottom,
      maxY: offset.y + area.bottom - visibleEdge - bounds.top,
    };
    element.setPointerCapture(event.pointerId);
    element.dataset.dragging = "true";
  };

  const moveDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    const x = Math.min(active.maxX, Math.max(active.minX, active.x + event.clientX - active.startX));
    const y = Math.min(active.maxY, Math.max(active.minY, active.y + event.clientY - active.startY));
    offsets.current.set(event.currentTarget, { x, y });
    event.currentTarget.style.setProperty("--drag-x", `${x}px`);
    event.currentTarget.style.setProperty("--drag-y", `${y}px`);
  };

  const endDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const dragHandlers = {
    onPointerDown: startDrag,
    onPointerMove: moveDrag,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: endDrag,
  };
  return (
    <section
      id="closing-cta"
      className={styles.closingCtaStage}
      aria-labelledby="closing-cta-title"
    >
      <div className={styles.closingCtaSticky}>
        <div className={styles.closingCtaSurface} data-nav-tone="light">
          <div className={styles.closingCanvas} aria-hidden="true">
            <svg className={styles.closingDraft} viewBox="0 0 360 330" fill="none" {...dragHandlers}>
              <rect x="24" y="28" width="302" height="248" rx="3" fill="var(--sys-sheet)" fillOpacity=".65" stroke="currentColor" />
              <path d="M24 58H326M76 58V276" stroke="currentColor" />
              <circle cx="40" cy="43" r="2" fill="currentColor" /><circle cx="49" cy="43" r="2" fill="currentColor" /><circle cx="58" cy="43" r="2" fill="currentColor" />
              <path d="M38 78H62M38 90H56M38 102H59M95 79H164M95 90H138" stroke="currentColor" strokeWidth="3" />
              <rect x="95" y="111" width="211" height="93" fill="currentColor" fillOpacity=".035" stroke="currentColor" strokeDasharray="3 4" />
              <path d="m176 142 15 15-15 15m33-30-15 15 15 15" stroke="currentColor" strokeWidth="2" />
              <rect x="95" y="220" width="61" height="37" rx="2" stroke="currentColor" /><rect x="170" y="220" width="61" height="37" rx="2" stroke="currentColor" /><rect x="245" y="220" width="61" height="37" rx="2" stroke="currentColor" />
              <g className={styles.closingSelection}>
                <path d="M88 104H313V211H88Z" stroke="var(--sys-brand-bold)" />
                {[ [85,101], [310,101], [85,208], [310,208] ].map(([x,y]) => <rect key={`${x}-${y}`} x={x} y={y} width="6" height="6" fill="var(--sys-sheet)" stroke="var(--sys-brand-bold)" />)}
              </g>
              <g className={styles.closingDesignCursor}>
                <path d="m284 198 5 22 6-7 9-2Z" fill="var(--sys-brand-bold)" stroke="var(--sys-sheet)" strokeWidth="2" />
                <rect x="300" y="219" width="59" height="23" rx="3" fill="var(--sys-brand-bold)" />
                <text x="329" y="234" textAnchor="middle" fill="var(--sys-sheet)" fontSize="11" fontWeight="500">Design</text>
              </g>
            </svg>
            <svg className={styles.closingPreview} viewBox="0 0 330 360" fill="none" {...dragHandlers}>
              <rect x="47" y="28" width="226" height="292" rx="5" fill="var(--sys-sheet)" fillOpacity=".8" stroke="currentColor" />
              <path d="M47 58H273" stroke="currentColor" /><path d="M64 43H86M218 43H255" stroke="currentColor" strokeWidth="3" />
              <rect x="63" y="74" width="194" height="119" rx="2" fill="currentColor" fillOpacity=".045" />
              <g className={styles.closingPreviewShape}>
                <path d="m121 108 40-19 40 19v45l-40 21-40-21Z" fill="var(--sys-brand-accent)" fillOpacity=".16" stroke="currentColor" />
                <path d="m121 108 40 21 40-21m-40 21v45" stroke="currentColor" />
              </g>
              <path d="M64 213H167M64 226H229M64 237H208" stroke="currentColor" strokeWidth="3" />
              <rect className={styles.closingPreviewButton} x="64" y="260" width="192" height="37" rx="2" fill="var(--sys-brand-bold)" fillOpacity=".1" />
              <path d="M132 278H181m-5-4 5 4-5 4" stroke="currentColor" />
              <g className={styles.closingBuildCursor}>
                <path d="m211 283 5 22 6-7 9-2Z" fill="var(--sys-ink)" stroke="var(--sys-sheet)" strokeWidth="2" />
                <rect x="227" y="305" width="51" height="23" rx="3" fill="var(--sys-ink)" />
                <text x="252" y="320" textAnchor="middle" fill="var(--sys-sheet)" fontSize="11" fontWeight="500">Build</text>
              </g>
            </svg>
          </div>
          <div className={styles.closingCtaContent}>
            <h2 ref={titleRef} id="closing-cta-title" className={styles.closingCtaTitle}>
              <span className={styles.closingCtaTitleLine}>혼자서는 망설였던 도전</span>
              <span className={styles.closingCtaTitleLine}>멋사에서 함께 시작해 보세요</span>
            </h2>
            <div className={styles.closingCtaActions}>
              <Button
                nativeButton={false}
                render={
                  <a
                    href={applicationFormUrl}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
                size="touch"
                className={styles.closingCtaPrimary}
              >
                14기 지원하기 <ArrowUpRight aria-hidden="true" />
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/projects" />}
                variant="outline"
                size="touch"
                className={styles.closingCtaSecondary}
              >
                프로젝트 보기 <ArrowUpRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
