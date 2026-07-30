"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Activity, Blocks, Layers3, Menu, PanelsTopLeft, X } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"

import {
  DocumentationSidebar,
  type DocumentationSidebarSection,
} from "@/components/documentation-sidebar"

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
  const [activeId, setActiveId] = useState(
    pathname.startsWith("/design-system/lab") ? "patterns" : (groups[0]?.id ?? ""),
  )
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    () => new Set([pathname.startsWith("/design-system/lab") ? "patterns" : "foundations"]),
  )
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)
  const wasMobileOpen = useRef(false)

  useEffect(() => {
    const targets = idsKey
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null)
    let animationFrame = 0

    const syncActiveId = () => {
      let nextId = targets[0]?.id ?? ""

      for (const target of targets) {
        const bounds = target.getBoundingClientRect()

        if (bounds.top > VIEWPORT_MARKER) break
        nextId = target.id
      }

      setActiveId((currentId) => currentId === nextId ? currentId : nextId)
      const activeGroup = groups.find((group) => (
        group.id === nextId || group.items.some((item) => item.id === nextId)
      ))
      if (activeGroup) {
        setExpandedSections((current) => {
          if (current.size === 1 && current.has(activeGroup.id)) return current
          return new Set([activeGroup.id])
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
  }, [groups, idsKey])

  useEffect(() => {
    if (!mobileOpen) {
      if (wasMobileOpen.current) {
        window.requestAnimationFrame(() => mobileButtonRef.current?.focus())
        wasMobileOpen.current = false
      }
      return
    }

    wasMobileOpen.current = true
    const mainContent = document.getElementById("system-content")
    const previousBodyOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"
    mainContent?.setAttribute("inert", "")
    mainContent?.setAttribute("aria-hidden", "true")

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false)
    }

    window.addEventListener("keydown", closeOnEscape)
    return () => {
      document.body.style.overflow = previousBodyOverflow
      mainContent?.removeAttribute("inert")
      mainContent?.removeAttribute("aria-hidden")
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [mobileOpen])

  const toggleSection = (id: string) => {
    setExpandedSections((current) => {
      if (current.size === 1 && current.has(id)) return new Set()
      return new Set([id])
    })
  }

  const selectItem = (id: string) => {
    const item = groups.flatMap((group) => group.items).find((candidate) => candidate.id === id)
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
      <div className={styles.mobileRailToolbar}>
        <button
          ref={mobileButtonRef}
          type="button"
          className={styles.mobileRailButton}
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "디자인 시스템 메뉴 닫기" : "디자인 시스템 메뉴 열기"}
          aria-expanded={mobileOpen}
          aria-controls="design-system-mobile-navigation"
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span>{mobileOpen ? "목차 닫기" : "목차"}</span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.aside
            id="design-system-mobile-navigation"
            className={styles.mobileRailSidebar}
            aria-label="디자인 시스템 모바일 목차"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <DocumentationSidebar
              sections={sections}
              expandedSections={expandedSections}
              activeItem={activeId}
              onToggle={toggleSection}
              onSelect={selectItem}
            />
          </motion.aside>
        ) : null}
      </AnimatePresence>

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
