"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cohorts, projects } from "@/lib/projects-data"
import styles from "./page.module.css"

const projectDepths = [32, 126, 58, 172, 78, 104, 142, 48, 122, 94, 188, 72]
const projectDrifts = [-4, 4, -3, 5, -4, 3, 5, -3, 4, 4, -5, 3]
const railScrollCompensation = 0.95

export default function ProjectsPage() {
  const [activeCohort, setActiveCohort] = useState(cohorts[0])
  const galleryRef = useRef<HTMLUListElement>(null)
  const railRef = useRef<HTMLElement>(null)
  const visibleProjects =
    activeCohort === cohorts[0]
      ? projects
      : projects.filter((project) => project.cohort === activeCohort)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const projectCards = [
      ...(galleryRef.current?.querySelectorAll<HTMLElement>(
        "[data-project-depth]",
      ) ?? []),
    ]
    const projectRail = railRef.current
    const projectLayout = projectRail?.parentElement
    let frame = 0

    const syncRailMotion = () => {
      if (!projectRail || !projectLayout || window.innerWidth < 1024) {
        projectRail?.style.removeProperty("--project-rail-start")
        projectRail?.style.removeProperty("--project-rail-travel")
        return
      }

      const layoutTop =
        projectLayout.getBoundingClientRect().top + window.scrollY
      const centeredOffset = Math.max(
        0,
        window.innerHeight / 2 - projectRail.offsetHeight / 2 - layoutTop,
      )
      const scrollRange = Math.max(
        0,
        document.body.offsetHeight - window.innerHeight,
      )

      projectRail.style.setProperty(
        "--project-rail-start",
        `${centeredOffset.toFixed(2)}px`,
      )
      projectRail.style.setProperty(
        "--project-rail-travel",
        `${(scrollRange * railScrollCompensation).toFixed(2)}px`,
      )
    }

    const update = () => {
      frame = 0
      const viewportCenter = window.innerHeight / 2
      const strength = window.innerWidth < 1024 ? 0.22 : 1

      projectCards.forEach((card) => {
        const rect = card.getBoundingClientRect()
        const distance =
          (rect.top + rect.height / 2 - viewportCenter) / window.innerHeight
        const depth = Number(card.dataset.projectDepth) * strength
        const drift = Number(card.dataset.projectDrift) * strength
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
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    const handleResize = () => {
      syncRailMotion()
      schedule()
    }

    syncRailMotion()
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", handleResize)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [activeCohort])

  return (
    <main
      data-surface="stage"
      className={`${styles.page} min-h-screen bg-background pt-[var(--sys-navigation-height)] text-foreground`}
    >
      <div
        id="project-list"
        className="mx-auto w-full max-w-[var(--sys-container-max)] px-[var(--sys-gutter)] py-[clamp(4rem,8vw,7rem)]"
      >
        <div className={styles.projectLayout}>
          <aside ref={railRef} className={styles.projectRail}>
            <h1 className="text-balance [font-family:var(--font-display)] [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]">
              프로젝트 <br />
              <span className="text-primary">갤러리.</span>
            </h1>
            <p className="mt-5 max-w-[var(--sys-reading-max)] text-pretty [font-size:var(--sys-type-ui-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
              멋쟁이사자처럼 한국공학대학교 부원들이 고민과 협업 끝에 완성한
              프로젝트를 소개합니다.
            </p>

            <div
              className={styles.cohortTabs}
              role="tablist"
              aria-label="프로젝트 기수 필터"
            >
              {cohorts.map((cohort) => {
                const isActive = activeCohort === cohort

                return (
                  <button
                    key={cohort}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="projects-panel"
                    className={styles.cohortTab}
                    onClick={() => setActiveCohort(cohort)}
                  >
                    {cohort}
                  </button>
                )
              })}
            </div>
          </aside>

          <section
            id="projects-panel"
            role="tabpanel"
            aria-label={`${activeCohort} 프로젝트`}
            className={styles.galleryColumn}
          >
            <ul ref={galleryRef} className={styles.projectGallery}>
              {visibleProjects.map((project, projectIndex) => (
                <li
                  key={project.id}
                  data-project-depth={
                    projectDepths[projectIndex % projectDepths.length]
                  }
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
                    <figure className="relative overflow-hidden bg-card">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} 프로젝트 화면`}
                          fill
                          priority={activeCohort === cohorts[0] && projectIndex < 3}
                          sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1023px) 50vw, 25vw"
                          className="object-cover transition-transform duration-[var(--sys-motion-layout)] ease-[var(--sys-ease-standard)] group-hover:scale-[1.01] motion-reduce:transform-none"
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

                      <ul
                        aria-label={`${project.title} 기술 스택`}
                        className="mt-4 flex flex-wrap gap-2"
                      >
                        {project.tags.map((tag) => (
                          <li key={tag}>
                            <Badge variant="neutral">{tag}</Badge>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
