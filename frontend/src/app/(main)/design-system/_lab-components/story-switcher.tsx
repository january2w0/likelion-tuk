"use client"

import Image from "next/image"
import { useId, useState } from "react"

import homeStyles from "@/components/home/home.module.css"

export type HomeStoryItem = {
  kicker: string
  title: string
  description: string
  image: string
}

export function HomeStorySwitcher({ stories }: { stories: HomeStoryItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mountedIndexes, setMountedIndexes] = useState<Set<number>>(() => new Set([0]))
  const panelId = `home-story-${useId().replaceAll(":", "")}`
  const activeStory = stories[activeIndex]

  if (!activeStory) return null

  const activate = (index: number) => {
    setMountedIndexes((current) => {
      if (current.has(index)) return current
      return new Set(current).add(index)
    })
    setActiveIndex(index)
  }

  return (
    <div className={homeStyles.storyLayout}>
      <div className={homeStyles.storyTabs} role="tablist" aria-label="멋쟁이사자처럼 주요 경험">
        {stories.map((story, index) => (
          <button
            key={story.kicker}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={panelId}
            className={homeStyles.storyTab}
            onMouseEnter={() => activate(index)}
            onFocus={() => activate(index)}
            onClick={() => activate(index)}
          >
            <strong>{story.kicker}</strong>
            <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      <div id={panelId} role="tabpanel" className={homeStyles.storyPanel}>
        <div className={homeStyles.storyImage}>
          {stories.map((story, index) => mountedIndexes.has(index) ? (
            <Image
              key={story.image}
              src={story.image}
              alt={activeIndex === index ? story.title : ""}
              aria-hidden={activeIndex !== index}
              fill
              sizes="(max-width: 768px) 100vw, 64vw"
              className={`${homeStyles.coverImage} ${homeStyles.storyImageLayer}`}
              data-active={activeIndex === index}
            />
          ) : null)}
          <span className={homeStyles.imageCounter}>
            {String(activeIndex + 1).padStart(2, "0")} / {String(stories.length).padStart(2, "0")}
          </span>
        </div>
        <div className={homeStyles.storyCopy} key={activeStory.title}>
          <h3>{activeStory.title}</h3>
          <p>{activeStory.description}</p>
        </div>
      </div>
    </div>
  )
}
