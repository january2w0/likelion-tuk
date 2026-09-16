"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"

import homeStyles from "./home.module.css"

export type ProjectGalleryItem = {
  id: string
  title: string
  description: string
  image: string
  tech: string[]
  cohort: string
}

const AUTOPLAY_INTERVAL = 3_000

const getProjectDistance = (index: number, activeIndex: number, projectCount: number) => {
  const directDistance = Math.abs(index - activeIndex)
  const distance = Math.min(directDistance, projectCount - directDistance)

  if (distance === 0) return "active"
  if (distance === 1) return "adjacent"
  return "distant"
}

export function ProjectGallery({ projects }: { projects: readonly ProjectGalleryItem[] }) {
  const [api, setApi] = useState<CarouselApi>()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const autoplayTimerRef = useRef<number | null>(null)
  const autoplayDeadlineRef = useRef(0)
  const autoplayRemainingRef = useRef(AUTOPLAY_INTERVAL)

  const updateActiveIndex = useCallback((carouselApi: CarouselApi) => {
    if (!carouselApi) return
    setActiveIndex(carouselApi.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!api) return

    let cancelled = false
    queueMicrotask(() => {
      if (!cancelled) updateActiveIndex(api)
    })
    api.on("select", updateActiveIndex)
    api.on("reInit", updateActiveIndex)

    return () => {
      cancelled = true
      api.off("select", updateActiveIndex)
      api.off("reInit", updateActiveIndex)
    }
  }, [api, updateActiveIndex])

  useEffect(() => {
    if (!api || projects.length < 2) return

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const stopAutoplay = () => {
      if (autoplayTimerRef.current === null) return

      autoplayRemainingRef.current = Math.max(
        0,
        autoplayDeadlineRef.current - performance.now(),
      )
      window.clearTimeout(autoplayTimerRef.current)
      autoplayTimerRef.current = null
    }

    const scheduleAutoplay = (delay = autoplayRemainingRef.current) => {
      if (isPaused || reducedMotionQuery.matches || autoplayTimerRef.current !== null) return

      autoplayRemainingRef.current = delay
      autoplayDeadlineRef.current = performance.now() + delay
      autoplayTimerRef.current = window.setTimeout(() => {
        autoplayTimerRef.current = null
        api.scrollNext()
        autoplayRemainingRef.current = AUTOPLAY_INTERVAL
        scheduleAutoplay(AUTOPLAY_INTERVAL)
      }, delay)
    }

    const syncAutoplay = () => {
      if (isPaused || reducedMotionQuery.matches) {
        stopAutoplay()
        return
      }

      scheduleAutoplay()
    }

    syncAutoplay()
    reducedMotionQuery.addEventListener("change", syncAutoplay)

    return () => {
      stopAutoplay()
      reducedMotionQuery.removeEventListener("change", syncAutoplay)
    }
  }, [api, isPaused, projects.length])

  if (projects.length === 0) return null

  return (
    <div
      className={homeStyles.projectGallery}
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false)
      }}
    >
      <Carousel
        className={homeStyles.projectCarousel}
        opts={{
          align: "center",
          duration: 44,
          loop: projects.length > 1,
          breakpoints: {
            "(prefers-reduced-motion: reduce)": { duration: 0 },
          },
        }}
        setApi={setApi}
        aria-label="프로젝트 갤러리"
      >
        <CarouselContent className={homeStyles.projectRail}>
          {projects.map((project, index) => (
            <CarouselItem
              key={project.id}
              className={homeStyles.projectSlide}
              data-distance={getProjectDistance(index, activeIndex, projects.length)}
              aria-current={activeIndex === index ? "true" : undefined}
              aria-label={`${index + 1} / ${projects.length}: ${project.title}`}
            >
              <article className={homeStyles.projectStory}>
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
                      sizes="(max-width: 639px) 86vw, (max-width: 959px) 64vw, 44vw"
                      className={homeStyles.coverImage}
                      onLoad={(event) => {
                        const image = event.currentTarget
                        const imageRatio = image.naturalWidth / image.naturalHeight
                        const frameRatio = 16 / 9

                        if (Math.abs(imageRatio - frameRatio) / frameRatio <= 0.01) {
                          image.dataset.frameFit = "cover"
                        }
                      }}
                    />
                  </figure>
                  <div className={homeStyles.projectStoryCopy}>
                    <div className={homeStyles.projectStoryNarrative}>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                  </div>
                </Link>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className={homeStyles.projectPagination} role="group" aria-label="프로젝트 슬라이드 선택">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-current={activeIndex === index ? "true" : undefined}
              aria-label={`${index + 1}번째 프로젝트: ${project.title}`}
              onClick={() => api?.scrollTo(index)}
            />
          ))}
        </div>
      </Carousel>
    </div>
  )
}
