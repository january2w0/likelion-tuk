"use client"

import Image from "next/image"
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react"

import homeStyles from "./home.module.css"

export type StorySwitcherItem = {
  kicker: string
  title: string
  description: string
  image: string
}

const AUTOPLAY_INTERVAL = 3_000

export function StorySwitcher({ stories }: { stories: readonly StorySwitcherItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mountedIndexes, setMountedIndexes] = useState<Set<number>>(() => new Set([0]))
  const panelId = `story-${useId().replaceAll(":", "")}`
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const activeStory = stories[activeIndex]

  useEffect(() => {
    if (stories.length < 2) return

    const timeout = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % stories.length

      setMountedIndexes((current) => {
        if (current.has(nextIndex)) return current
        return new Set(current).add(nextIndex)
      })
      setActiveIndex(nextIndex)
    }, AUTOPLAY_INTERVAL)

    return () => window.clearTimeout(timeout)
  }, [activeIndex, stories.length])

  if (!activeStory) return null

  const activate = (index: number) => {
    setMountedIndexes((current) => {
      if (current.has(index)) return current
      return new Set(current).add(index)
    })
    setActiveIndex(index)
  }

  const activateAndFocus = (index: number) => {
    activate(index)
    tabRefs.current[index]?.focus()
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null

    if (event.key === "ArrowRight") nextIndex = (index + 1) % stories.length
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + stories.length) % stories.length
    if (event.key === "Home") nextIndex = 0
    if (event.key === "End") nextIndex = stories.length - 1
    if (nextIndex === null) return

    event.preventDefault()
    activateAndFocus(nextIndex)
  }

  return (
    <div className={homeStyles.storyLayout}>
      <div className={homeStyles.storyTabs} role="tablist" aria-label="멋쟁이사자처럼 주요 경험">
        {stories.map((story, index) => (
          <button
            key={story.kicker}
            ref={(node) => { tabRefs.current[index] = node }}
            id={`${panelId}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={panelId}
            tabIndex={activeIndex === index ? 0 : -1}
            className={homeStyles.storyTab}
            onMouseEnter={() => activate(index)}
            onFocus={() => activate(index)}
            onClick={() => activate(index)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            <strong>{story.kicker}</strong>
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${panelId}-tab-${activeIndex}`}
        className={homeStyles.storyPanel}
      >
        <div className={homeStyles.storyImage}>
          {stories.map((story, index) => mountedIndexes.has(index) ? (
            <Image
              key={story.image}
              src={story.image}
              alt={activeIndex === index ? story.title : ""}
              aria-hidden={activeIndex !== index}
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 66vw, 48vw"
              className={`${homeStyles.coverImage} ${homeStyles.storyImageLayer}`}
              data-active={activeIndex === index}
            />
          ) : null)}
        </div>
        <div className={homeStyles.storyCopy} key={activeStory.title}>
          <h3>{activeStory.title}</h3>
          <p>{activeStory.description}</p>
        </div>
      </div>
    </div>
  )
}
