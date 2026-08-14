"use client"

import { useLayoutEffect, useRef, type ElementType, type MouseEvent } from "react"
import { ChevronDown } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { SearchField } from "@/components/ui/search-field"
import { cn } from "@/lib/utils"

import styles from "./documentation-sidebar.module.css"

const sidebarScrollPositions = new Map<string, number>()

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
  searchQuery,
  onSearchQueryChange,
  searchLabel = "문서 검색",
  searchShortcut = "⌘ K",
  scrollPersistenceKey,
  className,
}: {
  sections: ReadonlyArray<DocumentationSidebarSection>
  expandedSections: ReadonlySet<string>
  activeItem: string
  onToggle: (id: string) => void
  onSelect: (id: string) => void
  searchQuery?: string
  onSearchQueryChange?: (value: string) => void
  searchLabel?: string
  searchShortcut?: string
  scrollPersistenceKey?: string
  className?: string
}) {
  const sidebarRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!scrollPersistenceKey) return

    const sidebar = sidebarRef.current
    if (!sidebar) return

    sidebar.scrollTop = sidebarScrollPositions.get(scrollPersistenceKey) ?? 0

    return () => {
      sidebarScrollPositions.set(scrollPersistenceKey, sidebar.scrollTop)
    }
  }, [scrollPersistenceKey])

  return (
    <div
      ref={sidebarRef}
      className={cn(styles.sidebarInner, className)}
      data-documentation-sidebar
      data-lenis-prevent
    >
      {onSearchQueryChange ? (
        <SearchField
          data-documentation-search
          label={searchLabel}
          labelHidden
          value={searchQuery ?? ""}
          onValueChange={onSearchQueryChange}
          placeholder={searchLabel}
          shortcut={searchShortcut}
          clearLabel="검색어 지우기"
          className="mb-4"
          inputClassName="text-xs"
        />
      ) : null}

      {searchQuery?.trim() && sections.length === 0 ? (
        <p role="status" className="px-2 py-4 text-center text-xs text-muted-foreground">
          일치하는 문서가 없습니다.
        </p>
      ) : null}

      {sections.map((section) => {
        const Icon = section.icon
        const expanded = expandedSections.has(section.id)
        const active = activeItem === section.id
          || section.items.some((item) => item.id === activeItem)

        return (
          <Collapsible
            key={section.id}
            open={expanded}
            onOpenChange={(open) => {
              if (open !== expanded) onToggle(section.id)
            }}
          >
            <CollapsibleTrigger
              render={<button
                type="button"
                className={cn(styles.sectionButton, active && styles.sectionButtonActive)}
              />}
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
            </CollapsibleTrigger>

            <CollapsibleContent className={styles.itemList}>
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
            </CollapsibleContent>
          </Collapsible>
        )
      })}
    </div>
  )
}
