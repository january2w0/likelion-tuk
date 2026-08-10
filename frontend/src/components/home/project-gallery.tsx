"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"

import homeStyles from "./home.module.css"

export type ProjectGalleryItem = {
  id: string
  title: string
  description: string
  image: string
  tech: string[]
  cohort: string
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

export function ProjectGallery({ projects }: { projects: readonly ProjectGalleryItem[] }) {
  const filters = useMemo(
    () => ["ALL", ...Array.from(new Set(projects.map((project) => project.cohort)))],
    [projects],
  )
  const [activeFilter, setActiveFilter] = useState("ALL")
  const [activeIndex, setActiveIndex] = useState(0)
  const railRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const activeIndexRef = useRef(0)
  const pendingIndexRef = useRef<number | null>(null)
  const filterFrameRef = useRef(0)
  const visibleProjects = useMemo(
    () => projects.filter(
      (project) => activeFilter === "ALL" || project.cohort === activeFilter,
    ),
    [activeFilter, projects],
  )
  const activeProject = visibleProjects[activeIndex] ?? visibleProjects[0]

  useEffect(() => {
    const rail = railRef.current
    const cards = cardRefs.current.slice(0, visibleProjects.length).filter(Boolean) as HTMLElement[]
    if (!rail || cards.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        const railCenter = rail.getBoundingClientRect().left + rail.clientWidth / 2
        const closestCard = cards.reduce((closest, card) => {
          const cardCenter = card.getBoundingClientRect().left + card.clientWidth / 2
          const closestCenter = closest.getBoundingClientRect().left + closest.clientWidth / 2
          return Math.abs(cardCenter - railCenter) < Math.abs(closestCenter - railCenter)
            ? card
            : closest
        })
        const nextIndex = Number(closestCard.dataset.projectIndex)
        if (!Number.isInteger(nextIndex)) return
        const pendingIndex = pendingIndexRef.current
        if (pendingIndex !== null && nextIndex !== pendingIndex) return
        if (pendingIndex === nextIndex) pendingIndexRef.current = null
        if (activeIndexRef.current === nextIndex) return
        activeIndexRef.current = nextIndex
        setActiveIndex(nextIndex)
      },
      { root: rail, threshold: [0.4, 0.55, 0.7, 0.85] },
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [activeFilter, visibleProjects.length])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    let wheelAnimationFrame = 0
    let wheelReleaseTimer = 0
    let gestureLocked = false
    let animationFinished = true

    const scheduleGestureRelease = () => {
      window.clearTimeout(wheelReleaseTimer)
      wheelReleaseTimer = window.setTimeout(() => {
        if (animationFinished) gestureLocked = false
      }, 160)
    }

    const translateWheelToRail = (event: globalThis.WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
      if (Math.abs(event.deltaY) < 4) return

      if (gestureLocked) {
        event.preventDefault()
        scheduleGestureRelease()
        return
      }

      const direction = event.deltaY > 0 ? 1 : -1
      const nextIndex = Math.min(
        Math.max(activeIndexRef.current + direction, 0),
        visibleProjects.length - 1,
      )
      if (nextIndex === activeIndexRef.current) return

      const targetCard = cardRefs.current[nextIndex]
      if (!targetCard) return

      event.preventDefault()
      gestureLocked = true
      animationFinished = false
      pendingIndexRef.current = nextIndex
      activeIndexRef.current = nextIndex
      setActiveIndex(nextIndex)

      const maxScroll = rail.scrollWidth - rail.clientWidth
      const targetScrollLeft = Math.min(
        Math.max(targetCard.offsetLeft - (rail.clientWidth - targetCard.offsetWidth) / 2, 0),
        maxScroll,
      )

      if (prefersReducedMotion()) {
        rail.scrollLeft = targetScrollLeft
        animationFinished = true
        scheduleGestureRelease()
        return
      }

      const startScrollLeft = rail.scrollLeft
      const startTime = performance.now()
      const duration = 520
      rail.dataset.wheelScrolling = "true"
      const animateToProject = (time: number) => {
        const progress = Math.min((time - startTime) / duration, 1)
        const easedProgress = 1 - (1 - progress) ** 3
        rail.scrollLeft = startScrollLeft + (targetScrollLeft - startScrollLeft) * easedProgress

        if (progress < 1) {
          wheelAnimationFrame = window.requestAnimationFrame(animateToProject)
          return
        }

        rail.scrollLeft = targetScrollLeft
        wheelAnimationFrame = 0
        animationFinished = true
        delete rail.dataset.wheelScrolling
        scheduleGestureRelease()
      }

      wheelAnimationFrame = window.requestAnimationFrame(animateToProject)
    }

    rail.addEventListener("wheel", translateWheelToRail, { passive: false })
    return () => {
      if (wheelAnimationFrame) window.cancelAnimationFrame(wheelAnimationFrame)
      window.clearTimeout(wheelReleaseTimer)
      delete rail.dataset.wheelScrolling
      rail.removeEventListener("wheel", translateWheelToRail)
    }
  }, [visibleProjects.length])

  useEffect(() => () => {
    window.cancelAnimationFrame(filterFrameRef.current)
  }, [])

  const selectFilter = (filter: string) => {
    setActiveFilter(filter)
    pendingIndexRef.current = 0
    activeIndexRef.current = 0
    setActiveIndex(0)
    window.cancelAnimationFrame(filterFrameRef.current)
    filterFrameRef.current = window.requestAnimationFrame(() => {
      filterFrameRef.current = 0
      railRef.current?.scrollTo({ left: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
    })
  }

  const moveToProject = (nextIndex: number) => {
    const boundedIndex = Math.min(Math.max(nextIndex, 0), visibleProjects.length - 1)
    pendingIndexRef.current = boundedIndex
    activeIndexRef.current = boundedIndex
    setActiveIndex(boundedIndex)
    cardRefs.current[boundedIndex]?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    })
  }

  if (projects.length === 0) return null

  return (
    <div className={homeStyles.projectGallery}>
      <div className={homeStyles.projectGalleryTopbar}>
        <div className={homeStyles.projectFilters} role="group" aria-label="프로젝트 기수 필터">
          {filters.map((filter) => {
            const count = projects.filter(
              (project) => filter === "ALL" || project.cohort === filter,
            ).length
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => selectFilter(filter)}
              >
                {filter === "ALL" ? "전체" : filter}{" "}
                <span>{String(count).padStart(2, "0")}</span>
              </button>
            )
          })}
        </div>
        <div className={homeStyles.projectGalleryControls}>
          <div className={homeStyles.projectProgress} aria-hidden="true">
            {visibleProjects.map((project, index) => (
              <span key={project.title} data-current={index <= activeIndex} />
            ))}
          </div>
        </div>
        <span className={homeStyles.srOnly} aria-live="polite">
          {activeProject?.title} 프로젝트가 중앙에 있습니다.
        </span>
      </div>

      <div
        ref={railRef}
        className={homeStyles.projectRail}
        role="region"
        aria-label="프로젝트 가로 갤러리"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault()
            moveToProject(activeIndex - 1)
          }
          if (event.key === "ArrowRight") {
            event.preventDefault()
            moveToProject(activeIndex + 1)
          }
        }}
      >
        {visibleProjects.map((project, index) => (
          <article
            key={project.id}
            ref={(node) => { cardRefs.current[index] = node }}
            className={homeStyles.projectStory}
            data-project-index={index}
            aria-current={activeIndex === index ? "true" : undefined}
          >
            <Link
              href={`/projects/${project.id}`}
              className={homeStyles.projectStoryLink}
              aria-label={`${project.title} 프로젝트 상세 보기`}
            >
            <figure className={homeStyles.projectStoryMedia}>
              <Image
                src={project.image}
                alt={`${project.title} 프로젝트 화면`}
                fill
                sizes="(max-width: 767px) 86vw, (max-width: 1199px) 78vw, 76rem"
                className={homeStyles.coverImage}
              />
            </figure>
            <div className={homeStyles.projectStoryCopy}>
              <div className={homeStyles.projectStoryNarrative}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className={homeStyles.projectStoryStack}>
                <ul aria-label={`${project.title} 기술 스택`}>
                  {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
