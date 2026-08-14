"use client"

import { useEffect, useState } from "react"

import { OnThisPage, type OnThisPageItem } from "@/components/ui/on-this-page"

export function ProjectToc({ items }: { items: ReadonlyArray<OnThisPageItem> }) {
  const [activeId, setActiveId] = useState(() => String(items[0]?.id ?? ""))

  useEffect(() => {
    if (!items.length) return

    let animationFrame = 0
    const syncActiveItem = () => {
      window.cancelAnimationFrame(animationFrame)
      animationFrame = window.requestAnimationFrame(() => {
        const activationLine = window.scrollY + Math.min(window.innerHeight * 0.28, 180)
        const atDocumentEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
        let currentId = String(items[0].id)

        for (const item of items) {
          const element = document.getElementById(String(item.id))
          if (element && element.offsetTop <= activationLine) currentId = String(item.id)
        }

        if (atDocumentEnd) currentId = String(items.at(-1)?.id ?? currentId)
        setActiveId((current) => current === currentId ? current : currentId)
      })
    }

    syncActiveItem()
    window.addEventListener("scroll", syncActiveItem, { passive: true })
    window.addEventListener("resize", syncActiveItem)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("scroll", syncActiveItem)
      window.removeEventListener("resize", syncActiveItem)
    }
  }, [items])

  return <OnThisPage items={items} activeId={activeId} />
}
