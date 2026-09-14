"use client"

import { useEffect, useState } from "react"
import { Activity, Blocks, Layers3, Menu } from "lucide-react"

import {
  DocumentationSidebar,
  type DocumentationSidebarSection,
} from "@/components/documentation-sidebar"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import type { DesignSystemNavigationGroup } from "../_data/navigation"
import styles from "../design-system.module.css"

const VIEWPORT_MARKER = 160

const groupIcons = {
  foundations: Layers3,
  components: Blocks,
  behavior: Activity,
} as const

export function DesignSystemRail({
  groups,
}: {
  groups: ReadonlyArray<DesignSystemNavigationGroup>
}) {
  const sections: ReadonlyArray<DocumentationSidebarSection> = groups.map((group) => ({
      id: group.id,
      title: group.label,
      icon: groupIcons[group.id as keyof typeof groupIcons] ?? Layers3,
      items: group.items.map(({ id, title }) => ({ id, title, href: `#${id}` })),
    }))
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "")
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    () => new Set(groups.map((group) => group.id)),
  )
  const [mobileOpen, setMobileOpen] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const targets = groups
      .flatMap((group) => [group.id, ...group.items.map(({ id }) => id)])
      .map((id) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null)
    const footer = document.querySelector("footer")
    let animationFrame = 0

    const syncActiveId = () => {
      let nextId = targets[0]?.id ?? ""
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const nextFooterVisible = footer ? footer.getBoundingClientRect().top < window.innerHeight : false

      setFooterVisible(nextFooterVisible)

      if (atPageEnd) {
        nextId = targets.at(-1)?.id ?? nextId
      } else {
        for (const target of targets) {
          const bounds = target.getBoundingClientRect()

          if (bounds.top > VIEWPORT_MARKER) break
          nextId = target.id
        }
      }

      setActiveId((currentId) => currentId === nextId ? currentId : nextId)
      const activeGroup = groups.find((group) => (
        group.id === nextId || group.items.some((item) => item.id === nextId)
      ))
      if (activeGroup) {
        setExpandedSections((current) => {
          if (current.has(activeGroup.id)) return current
          const next = new Set(current)
          next.add(activeGroup.id)
          return next
        })
      }
    }

    const scheduleSync = () => {
      if (animationFrame !== 0) return

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0
        syncActiveId()
      })
    }

    const syncHashTarget = () => {
      const hashId = window.location.hash.slice(1)
      const target = hashId ? document.getElementById(hashId) : null

      if (target && targets.includes(target)) {
        const previousScrollBehavior = document.documentElement.style.scrollBehavior
        document.documentElement.style.scrollBehavior = "auto"
        target.scrollIntoView({ behavior: "auto", block: "start" })
        document.documentElement.style.scrollBehavior = previousScrollBehavior
        setActiveId(hashId)
      }
      scheduleSync()
    }

    let cancelled = false
    let hashAlignmentActive = false
    let settledFrame = 0
    let settleTimer = 0
    let layoutObserver: ResizeObserver | undefined
    const stopHashAlignment = () => {
      hashAlignmentActive = false
      window.cancelAnimationFrame(settledFrame)
      window.clearTimeout(settleTimer)
      layoutObserver?.disconnect()
    }
    const alignAfterLayout = () => {
      if (cancelled || !hashAlignmentActive) return

      window.cancelAnimationFrame(settledFrame)
      settledFrame = window.requestAnimationFrame(syncHashTarget)
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(() => {
        syncHashTarget()
        stopHashAlignment()
      }, 1200)
    }

    const startHashAlignment = () => {
      stopHashAlignment()
      if (!window.location.hash) {
        scheduleSync()
        return
      }

      hashAlignmentActive = true
      layoutObserver = new ResizeObserver(alignAfterLayout)
      layoutObserver.observe(document.body)
      alignAfterLayout()
    }

    const alignmentCancelEvents = ["wheel", "touchstart", "pointerdown", "keydown"] as const
    startHashAlignment()
    void document.fonts.ready.then(alignAfterLayout)
    window.addEventListener("load", alignAfterLayout, { once: true })
    window.addEventListener("scroll", scheduleSync, { passive: true })
    window.addEventListener("resize", scheduleSync)
    window.addEventListener("hashchange", startHashAlignment)
    alignmentCancelEvents.forEach((eventName) => {
      window.addEventListener(eventName, stopHashAlignment, { passive: true })
    })

    return () => {
      cancelled = true
      stopHashAlignment()
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("load", alignAfterLayout)
      window.removeEventListener("scroll", scheduleSync)
      window.removeEventListener("resize", scheduleSync)
      window.removeEventListener("hashchange", startHashAlignment)
      alignmentCancelEvents.forEach((eventName) => {
        window.removeEventListener(eventName, stopHashAlignment)
      })
    }
  }, [groups])

  const toggleSection = (id: string) => {
    setExpandedSections((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectItem = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return

    window.history.replaceState(null, "", `#${id}`)
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    })
    setMobileOpen(false)
  }

  return (
    <>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger
          render={<Button
            type="button"
            variant="secondary"
            size="default"
            className={styles.mobileRailButton}
            aria-label="디자인 시스템 목차 열기"
            data-footer-visible={footerVisible}
          />}
        >
          <Menu data-icon="inline-start" aria-hidden="true" />
          <span className={styles.mobileRailLabel}>목차</span>
        </SheetTrigger>

        <SheetContent
          id="design-system-mobile-navigation"
          side="bottom"
          className={styles.mobileRailSheet}
          data-surface="stage"
        >
          <SheetHeader className={styles.mobileRailSheetHeader}>
            <SheetTitle>목차</SheetTitle>
            <SheetDescription className="sr-only">Foundations, Components, Behavior로 이동합니다.</SheetDescription>
          </SheetHeader>
          <nav className={styles.mobileRailSidebar} aria-label="디자인 시스템 모바일 목차">
            <DocumentationSidebar
              sections={sections}
              expandedSections={expandedSections}
              activeItem={activeId}
              onToggle={toggleSection}
              onSelect={selectItem}
            />
          </nav>
        </SheetContent>
      </Sheet>

      <nav className={styles.rail} aria-label="디자인 시스템 목차">
        <DocumentationSidebar
          sections={sections}
          expandedSections={expandedSections}
          activeItem={activeId}
          onToggle={toggleSection}
          onSelect={selectItem}
        />
      </nav>
    </>
  )
}
