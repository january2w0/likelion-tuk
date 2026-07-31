"use client"

import { useEffect, useMemo, useState } from "react"
import { Activity, Blocks, Layers3, Menu, PanelsTopLeft } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"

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
import styles from "../design-system-v2.module.css"

const VIEWPORT_MARKER = 160
const groupIcons = {
  foundations: Layers3,
  components: Blocks,
  patterns: PanelsTopLeft,
  behavior: Activity,
} as const

export function DesignSystemRail({
  groups,
}: {
  groups: ReadonlyArray<DesignSystemNavigationGroup>
}) {
  const pathname = usePathname()
  const router = useRouter()
  const sections = useMemo<ReadonlyArray<DocumentationSidebarSection>>(
    () => groups.map((group) => ({
      id: group.id,
      title: group.label,
      icon: groupIcons[group.id as keyof typeof groupIcons] ?? Layers3,
      items: group.items.map(({ id, title, href }) => ({ id, title, href })),
    })),
    [groups],
  )
  const idsKey = groups
    .flatMap((group) => [group.id, ...group.items.map(({ id }) => id)])
    .join("|")
  const itemsById = useMemo(
    () => new Map(groups.flatMap((group) => group.items).map((item) => [item.id, item])),
    [groups],
  )
  const [activeId, setActiveId] = useState(
    pathname.startsWith("/design-system/lab") ? "patterns" : (groups[0]?.id ?? ""),
  )
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    () => new Set(groups.map((group) => group.id)),
  )
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const targets = idsKey
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null)
    let animationFrame = 0

    const syncActiveId = () => {
      let nextId = targets[0]?.id ?? ""
      const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2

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
      const nextItem = itemsById.get(nextId)
      if (nextItem && window.location.hash !== `#${nextId}`) {
        window.history.replaceState(null, "", nextItem.href)
      }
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
      const hashId = decodeURIComponent(window.location.hash.slice(1))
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
    let settledFrame = 0
    let settleTimer = 0
    let layoutObserver: ResizeObserver | undefined
    const initialHash = window.location.hash
    const alignAfterLayout = () => {
      if (cancelled || window.location.hash !== initialHash) return

      window.cancelAnimationFrame(settledFrame)
      settledFrame = window.requestAnimationFrame(syncHashTarget)
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(() => {
        syncHashTarget()
        layoutObserver?.disconnect()
      }, 500)
    }

    if (initialHash) {
      layoutObserver = new ResizeObserver(alignAfterLayout)
      layoutObserver.observe(document.body)
    }

    const initialFrame = window.requestAnimationFrame(alignAfterLayout)
    void document.fonts.ready.then(alignAfterLayout)
    window.addEventListener("load", alignAfterLayout, { once: true })
    window.addEventListener("scroll", scheduleSync, { passive: true })
    window.addEventListener("resize", scheduleSync)
    window.addEventListener("hashchange", syncHashTarget)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(initialFrame)
      window.cancelAnimationFrame(settledFrame)
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(settleTimer)
      layoutObserver?.disconnect()
      window.removeEventListener("load", alignAfterLayout)
      window.removeEventListener("scroll", scheduleSync)
      window.removeEventListener("resize", scheduleSync)
      window.removeEventListener("hashchange", syncHashTarget)
    }
  }, [groups, idsKey, itemsById])

  const toggleSection = (id: string) => {
    setExpandedSections((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectItem = (id: string) => {
    const item = itemsById.get(id)
    if (!item) return

    const [targetPath] = item.href.split("#")
    if (targetPath && targetPath !== pathname) {
      setMobileOpen(false)
      router.push(item.href)
      return
    }

    const target = document.getElementById(id)
    if (!target) return

    window.history.replaceState(null, "", item.href)
    const previousScrollBehavior = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = "auto"
    target.scrollIntoView({ behavior: "auto", block: "start" })
    document.documentElement.style.scrollBehavior = previousScrollBehavior
    setActiveId(id)
    setMobileOpen(false)
  }

  return (
    <>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <div className={styles.mobileRailToolbar}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="touch"
              className={styles.mobileRailButton}
              aria-label="디자인 시스템 목차 열기"
            >
              <Menu data-icon="inline-start" aria-hidden="true" />
              <span>목차</span>
            </Button>
          </SheetTrigger>
        </div>

        <SheetContent
          id="design-system-mobile-navigation"
          side="left"
          className={styles.mobileRailSheet}
          aria-label="디자인 시스템 모바일 목차"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>디자인 시스템 목차</SheetTitle>
            <SheetDescription>Foundations, Components, Behavior, Patterns로 이동합니다.</SheetDescription>
          </SheetHeader>
          <div className={styles.mobileRailSidebar}>
            <DocumentationSidebar
              sections={sections}
              expandedSections={expandedSections}
              activeItem={activeId}
              onToggle={toggleSection}
              onSelect={selectItem}
            />
          </div>
        </SheetContent>
      </Sheet>

      <aside className={styles.rail} aria-label="디자인 시스템 목차">
        <DocumentationSidebar
          sections={sections}
          expandedSections={expandedSections}
          activeItem={activeId}
          onToggle={toggleSection}
          onSelect={selectItem}
        />
      </aside>
    </>
  )
}
