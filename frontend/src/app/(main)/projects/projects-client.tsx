"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { useLenis } from "lenis/react"

import { AmbientParticles } from "@/components/ui/ambient-particles"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { NotionProject } from "@/lib/notion"
import styles from "./page.module.css"

const projectDrifts = [-4, 4, -3, 5, -4, 3, 5, -3, 4, 4, -5, 3]
const railScrollCompensation = 0.95

type ProjectCard = Pick<NotionProject, "id" | "title" | "description" | "year" | "image">

export function ProjectsClient({ projects }: { projects: ProjectCard[] }) {
  const years = [
    "전체",
    ...Array.from(new Set(projects.map((project) => project.year))),
  ]
  const [activeYear, setActiveYear] = useState(years[0])
  const galleryRef = useRef<HTMLUListElement>(null)
  const layoutRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLElement>(null)
  const scrollPositionRef = useRef(0)
  const renderFrameRef = useRef<() => void>(() => undefined)
  const visibleProjects =
    activeYear === years[0]
      ? projects
      : projects.filter((project) => project.year === activeYear)

  useLenis((lenis) => {
    scrollPositionRef.current = lenis.animatedScroll
    renderFrameRef.current()
  })

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const projectCards = [
      ...(galleryRef.current?.querySelectorAll<HTMLElement>(
        "[data-project-card]",
      ) ?? []),
    ]
    const projectLayout = layoutRef.current
    const projectRail = railRef.current
    let frame = 0

    const update = () => {
      frame = 0
      const scrollPosition = scrollPositionRef.current
      const viewportCenter = window.innerHeight / 2
      const galleryWidth = galleryRef.current?.clientWidth ?? window.innerWidth
      const isCompact = window.innerWidth < 1024
      const depthScale = isCompact ? 90 : 1800
      const depthPivot = isCompact ? 0 : 0.3
      const driftScale = isCompact ? 0.3 : 1

      projectCards.forEach((card) => {
        const rect = card.getBoundingClientRect()
        const distance =
          (rect.top + rect.height / 2 - viewportCenter) / window.innerHeight
        const depth = (rect.width / galleryWidth - depthPivot) * depthScale
        const drift = Number(card.dataset.projectDrift) * driftScale
        const progress = Math.max(-0.8, Math.min(0.8, distance))
        card.style.setProperty(
          "--project-parallax-x",
          `${(progress * drift).toFixed(2)}px`,
        )
        card.style.setProperty(
          "--project-parallax-y",
          `${(progress * depth).toFixed(2)}px`,
        )
      })

      if (!projectLayout || !projectRail || window.innerWidth < 1024) {
        projectRail?.style.removeProperty("--project-rail-offset")
        return
      }

      const layoutTop =
        projectLayout.getBoundingClientRect().top + scrollPosition
      const centeredOffset = Math.max(
        0,
        viewportCenter - projectRail.offsetHeight / 2 - layoutTop,
      )
      const availableTravel = Math.max(
        0,
        projectLayout.offsetHeight - projectRail.offsetHeight - centeredOffset,
      )
      const compensatedTravel = Math.min(
        scrollPosition * railScrollCompensation,
        availableTravel,
      )

      projectRail.style.setProperty(
        "--project-rail-offset",
        `${(centeredOffset + compensatedTravel).toFixed(2)}px`,
      )
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    scrollPositionRef.current = window.scrollY
    renderFrameRef.current = update
    const resizeObserver = new ResizeObserver(schedule)
    if (projectLayout) resizeObserver.observe(projectLayout)
    if (projectRail) resizeObserver.observe(projectRail)
    update()
    window.addEventListener("resize", schedule)

    return () => {
      window.removeEventListener("resize", schedule)
      resizeObserver.disconnect()
      renderFrameRef.current = () => undefined
      projectRail?.style.removeProperty("--project-rail-offset")
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [activeYear])

  return (
    <div
      data-surface="stage"
      className={`${styles.page} min-h-screen bg-background pt-[var(--sys-navigation-height)] text-foreground`}
    >
      <div
        id="project-list"
        className={`${styles.projectBackdrop} mx-auto w-full max-w-[var(--sys-container-max)] px-[var(--sys-gutter)] pt-[clamp(3.5rem,6vw,5.5rem)] pb-[clamp(10rem,11vw,12rem)]`}
      >
        <div className={styles.projectParticleBoundary} aria-hidden="true">
          <AmbientParticles
            className={styles.projectParticles}
            canvasClassName={styles.projectParticlesCanvas}
            density={0.7}
          />
        </div>

        <div
          ref={layoutRef}
          className={`${styles.projectLayout} ${styles.projectContent}`}
        >
          <aside ref={railRef} className={styles.projectRail}>
            <h1 className="text-balance [font-family:var(--font-display)] [font-size:clamp(1.75rem,2.25vw,2.25rem)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]">
              함께 고민하고 완성한 <span className="text-primary">프로젝트</span>를
              만나보세요
            </h1>

            <ToggleGroup
              className={styles.cohortTabs}
              aria-label="프로젝트 연도 필터"
              value={[activeYear]}
              onValueChange={(value) => {
                if (value[0]) setActiveYear(value[0])
              }}
            >
              {years.map((year) => (
                <ToggleGroupItem
                  key={year}
                  value={year}
                  aria-controls="projects-panel"
                  className={styles.cohortTab}
                >
                  {year}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <p className="sr-only" role="status">
              {activeYear} 프로젝트 {visibleProjects.length}개
            </p>
          </aside>

          <section
            id="projects-panel"
            aria-label={`${activeYear} 프로젝트`}
            className={styles.galleryColumn}
          >
            <ul ref={galleryRef} className={styles.projectGallery}>
              {visibleProjects.map((project, projectIndex) => (
                <li
                  key={project.id}
                  data-project-card
                  data-project-drift={
                    projectDrifts[projectIndex % projectDrifts.length]
                  }
                  className={`${styles.projectWork} min-w-0`}
                >
                  <Link
                    href={`/projects/${project.id}`}
                    aria-label={`${project.title} 프로젝트 상세 보기`}
                    className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <div className={styles.projectMediaShell}>
                      <span className={styles.projectMediaGlow} aria-hidden="true" />
                      <figure
                        className={
                          project.image
                            ? styles.projectMedia
                            : styles.projectMediaFallback
                        }
                      >
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={`${project.title} 프로젝트 화면`}
                            width={1600}
                            height={900}
                            priority={activeYear === years[0] && projectIndex < 3}
                            sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1023px) 50vw, 25vw"
                            className={styles.projectMediaImage}
                          />
                        ) : (
                          <div
                            className="absolute inset-0 flex items-end justify-end bg-card p-5"
                            aria-hidden="true"
                          >
                            <span className="text-muted-foreground [font-family:var(--font-display)] text-[clamp(3rem,6vw,5rem)] font-bold leading-none tracking-[-0.08em]">
                              {project.title.slice(0, 2).toUpperCase()}
                            </span>
                          </div>
                        )}
                      </figure>
                    </div>

                    <div className="mt-4 flex min-w-0 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="[font-family:var(--font-display)] [font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [letter-spacing:var(--sys-type-heading-tracking)] [line-height:var(--sys-type-heading-leading)] transition-colors group-hover:text-primary">
                          {project.title}
                        </h2>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 size-5 shrink-0 text-primary transition-transform duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                        />
                      </div>
                      <p className="mt-3 text-pretty [font-size:var(--sys-type-ui-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                        {project.description}
                      </p>

                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
