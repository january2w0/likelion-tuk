"use client"

import { useState } from "react"

import {
  OnThisPage,
  type OnThisPageItem,
} from "@/components/ui/on-this-page"

export function OnThisPageDemo({
  items,
  initialActiveId,
  title,
  className,
}: {
  items: ReadonlyArray<OnThisPageItem>
  initialActiveId: string
  title?: string
  className?: string
}) {
  const [activeId, setActiveId] = useState(initialActiveId)

  return (
    <OnThisPage
      items={items}
      activeId={activeId}
      title={title}
      className={className}
      onItemSelect={setActiveId}
    />
  )
}
