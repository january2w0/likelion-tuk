"use client"

import type { ElementType, MouseEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronDown, Search } from "lucide-react"

import { cn } from "@/lib/utils"

import styles from "./documentation-sidebar.module.css"

type DocumentationSidebarItem = {
  id: string
  title: string
  href?: string
}

export type DocumentationSidebarSection = {
  id: string
  title: string
  icon: ElementType
  items: ReadonlyArray<DocumentationSidebarItem>
}

export function DocumentationSidebar({
  sections,
  expandedSections,
  activeItem,
  onToggle,
  onSelect,
  onOpenSearch,
  searchLabel = "문서 검색",
  searchShortcut = "⌘ K",
  className,
}: {
  sections: ReadonlyArray<DocumentationSidebarSection>
  expandedSections: ReadonlySet<string>
  activeItem: string
  onToggle: (id: string) => void
  onSelect: (id: string) => void
  onOpenSearch?: () => void
  searchLabel?: string
  searchShortcut?: string
  className?: string
}) {
  return (
    <div className={cn(styles.sidebarInner, className)} data-documentation-sidebar>
      {onOpenSearch ? (
        <button type="button" className={styles.searchButton} onClick={onOpenSearch}>
          <Search size={14} aria-hidden="true" />
          <span>{searchLabel}</span>
          <kbd>{searchShortcut}</kbd>
        </button>
      ) : null}

      {sections.map((section) => {
        const Icon = section.icon
        const expanded = expandedSections.has(section.id)
        const active = activeItem === section.id
          || section.items.some((item) => item.id === activeItem)

        return (
          <div key={section.id}>
            <button
              type="button"
              className={cn(styles.sectionButton, active && styles.sectionButtonActive)}
              onClick={() => onToggle(section.id)}
              aria-expanded={expanded}
            >
              <span className={styles.sectionTitle}>
                <Icon size={14} aria-hidden="true" />
                <span>{section.title}</span>
              </span>
              <ChevronDown
                size={12}
                className={styles.sectionChevron}
                data-expanded={expanded ? "true" : undefined}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  key={`${section.id}-items`}
                  className={styles.itemList}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: .22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {section.items.map((item) => {
                    const className = cn(
                      styles.itemButton,
                      item.id === activeItem && styles.itemButtonActive,
                    )
                    const current = item.id === activeItem ? "location" as const : undefined

                    if (item.href) {
                      return (
                        <a
                          key={item.id}
                          href={item.href}
                          className={className}
                          aria-current={current}
                          onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                            if (
                              event.button !== 0
                              || event.metaKey
                              || event.ctrlKey
                              || event.shiftKey
                              || event.altKey
                            ) return

                            event.preventDefault()
                            onSelect(item.id)
                          }}
                        >
                          {item.title}
                        </a>
                      )
                    }

                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={className}
                        onClick={() => onSelect(item.id)}
                        aria-current={current}
                      >
                        {item.title}
                      </button>
                    )
                  })}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
