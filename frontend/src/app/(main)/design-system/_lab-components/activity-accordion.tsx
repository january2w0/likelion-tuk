"use client"

import Image from "next/image"
import { useState } from "react"
import type { CSSProperties } from "react"

import homeStyles from "@/components/home/home.module.css"
import { cn } from "@/lib/utils"

export type HomeActivityItem = {
  number: string
  title: string
  englishTitle: string
  description: string
  image: string
}

export function HomeActivityAccordion({
  activities,
  value,
  defaultValue = activities[0]?.title ?? "",
  onValueChange,
  className,
}: {
  activities: HomeActivityItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const activeValue = value ?? internalValue

  const activate = (nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue)
    onValueChange?.(nextValue)
  }

  return (
    <div
      className={cn(homeStyles.activityAccordion, className)}
      role="group"
      aria-label="주요 활동 네 가지"
    >
      {activities.map((activity, index) => (
        <button
          key={activity.title}
          type="button"
          className={homeStyles.activityPanel}
          aria-pressed={activeValue === activity.title}
          onClick={() => activate(activity.title)}
          onFocus={() => activate(activity.title)}
          onMouseEnter={() => activate(activity.title)}
          style={{ "--activity-index": index } as CSSProperties}
        >
          <Image
            src={activity.image}
            alt=""
            fill
            sizes="(max-width: 959px) 100vw, 72vw"
            className={homeStyles.coverImage}
          />
          <span className={homeStyles.activityPanelShade} aria-hidden="true" />
          <span className={homeStyles.activityPanelMeta}>
            <span>{activity.englishTitle}</span>
          </span>
          <span className={homeStyles.activityPanelCopy}>
            <strong>{activity.title}</strong>
            <span>{activity.description}</span>
          </span>
        </button>
      ))}
    </div>
  )
}
