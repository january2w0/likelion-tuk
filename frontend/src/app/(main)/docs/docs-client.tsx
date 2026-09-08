
"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type ElementType, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Database,
  FileText,
  Leaf,
  Palette,
} from "lucide-react"

import type { NotionDoc, NotionDocMeta } from "@/lib/notion"
import { DocumentationSidebar } from "@/components/documentation-sidebar"
import { extractMarkdownHeadings } from "@/components/wiki/markdown-blocks"
import { WikiContent } from "@/components/wiki/wiki-editor"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { OnThisPage } from "@/components/ui/on-this-page"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

import styles from "./docs.module.css"

type DocItem = {
  id: string
  title: string
  description: string
}

type DocSection = {
  id: string
  title: string
  eyebrow: string
  icon: ElementType
  items: DocItem[]
}

type TocHeading = {
  id: string
  title: string
  level: 2 | 3
}

type ContentEntry = {
  title: string
  subtitle: string
  headings: TocHeading[]
  markdown: string
  content: ReactNode
}

function headingId(title: string) {
  return title.trim().toLocaleLowerCase("ko").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "")
}

const sectionPresentation: Record<string, { eyebrow: string; icon: ElementType }> = {
  "시작하기": { eyebrow: "Start here", icon: BookOpen },
  "기획·디자인": { eyebrow: "Product", icon: Palette },
  "프론트엔드": { eyebrow: "Interface", icon: Code2 },
  "백엔드 (Django)": { eyebrow: "Python", icon: Database },
  "백엔드 (Spring Boot)": { eyebrow: "Java", icon: Leaf },
}

function notionSections(docs: NotionDocMeta[]): DocSection[] {
  const grouped = new Map<string, NotionDocMeta[]>()
  for (const doc of docs) grouped.set(doc.section, [...(grouped.get(doc.section) ?? []), doc])
  return [...grouped].map(([title, items], index) => {
    const presentation = sectionPresentation[title]
    return {
      id: headingId(title) || `section-${index}`,
      title,
      eyebrow: presentation?.eyebrow ?? "Docs",
      icon: presentation?.icon ?? FileText,
      items: items.map((doc) => ({ id: doc.slug, title: doc.title, description: doc.summary })),
    }
  })
}

function notionContent(doc: NotionDoc): ContentEntry {
  const markdown = doc.markdown.replace(/^# .+\r?\n+/, "")
  const headings: TocHeading[] = extractMarkdownHeadings(markdown)
    .filter((heading) => heading.level === 2)
    .map((heading) => ({ ...heading, id: headingId(heading.title) }))
  return {
    title: doc.title,
    subtitle: doc.summary,
    headings,
    markdown,
    content: <WikiContent text={markdown} className={styles.prose} />,
  }
}

export function DocsClient({
  initialDocs,
  initialDoc,
  initialSlug,
}: {
  initialDocs: [NotionDocMeta, ...NotionDocMeta[]]
  initialDoc: NotionDoc
  initialSlug: string
}) {
  const router = useRouter()
  const activeSections = useMemo(() => notionSections(initialDocs), [initialDocs])
  const entry = useMemo(() => notionContent(initialDoc), [initialDoc])
  const activeFlatItems = useMemo(() => activeSections.flatMap((section) =>
    section.items.map((item) => ({ ...item, sectionId: section.id, sectionTitle: section.title })),
  ), [activeSections])
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    () => new Set(notionSections(initialDocs).map((section) => section.id)),
  )
  const activeItem = initialSlug
  const [activeHeading, setActiveHeading] = useState(
    entry.headings[0]?.id ?? "",
  )
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [pageCopyState, setPageCopyState] = useState<"idle" | "copied" | "error">("idle")
  const programmaticHeadingRef = useRef<string | null>(null)
  const scrollReleaseTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 821px)")
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false)
    }
    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [])

  const selectedMeta = activeFlatItems.find((item) => item.id === activeItem) ?? activeFlatItems[0]!
  const currentIndex = activeFlatItems.findIndex((item) => item.id === activeItem)
  const previous = currentIndex > 0 ? activeFlatItems[currentIndex - 1] : null
  const next = currentIndex < activeFlatItems.length - 1 ? activeFlatItems[currentIndex + 1] : null

  const filteredSections = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("ko")
    if (!normalized) return activeSections

    return activeSections.flatMap((section) => {
      if (section.title.toLocaleLowerCase("ko").includes(normalized)) return [section]
      const items = section.items.filter((item) =>
        `${item.title} ${item.description}`.toLocaleLowerCase("ko").includes(normalized),
      )
      return items.length ? [{ ...section, items }] : []
    })
  }, [activeSections, query])
  const visibleExpandedSections = useMemo(
    () => query.trim()
      ? new Set(filteredSections.map((section) => section.id))
      : expandedSections,
    [expandedSections, filteredSections, query],
  )

  const firstSlug = initialDocs[0].slug

  const selectItem = useCallback((id: string) => {
    const target = activeFlatItems.find((item) => item.id === id)
    if (target) {
      setExpandedSections((current) => {
        if (current.has(target.sectionId)) return current
        const next = new Set(current)
        next.add(target.sectionId)
        return next
      })
    }
    const targetPath = id === firstSlug ? "/docs" : `/docs/${encodeURIComponent(id)}`
    router.push(targetPath)
    setMobileOpen(false)
    setQuery("")
  }, [activeFlatItems, firstSlug, router])

  const toggleSection = useCallback((id: string) => {
    setExpandedSections((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        const visibleSearch = [...document.querySelectorAll<HTMLInputElement>("[data-documentation-search]")]
          .find((input) => input.offsetParent !== null)
        if (visibleSearch) visibleSearch.focus()
        else {
          setMobileOpen(true)
          window.setTimeout(() => {
            [...document.querySelectorAll<HTMLInputElement>("[data-documentation-search]")]
              .find((input) => input.offsetParent !== null)
              ?.focus()
          }, 0)
        }
      }
      if (event.key === "Escape") {
        setMobileOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    programmaticHeadingRef.current = null
    if (scrollReleaseTimerRef.current !== null) {
      window.clearTimeout(scrollReleaseTimerRef.current)
      scrollReleaseTimerRef.current = null
    }
    window.scrollTo({ top: 0, behavior: "auto" })

    return () => {
      if (scrollReleaseTimerRef.current !== null) {
        window.clearTimeout(scrollReleaseTimerRef.current)
      }
    }
  }, [activeItem])

  useEffect(() => {
    if (!entry.headings.length) return
    let animationFrame = 0

    const syncActiveHeading = () => {
      window.cancelAnimationFrame(animationFrame)
      animationFrame = window.requestAnimationFrame(() => {
        if (programmaticHeadingRef.current) return

        const activationLine = window.scrollY + Math.min(window.innerHeight * 0.28, 180)
        const atDocumentEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
        let currentHeading = entry.headings[0].id

        for (const heading of entry.headings) {
          const element = document.getElementById(heading.id)
          if (element && element.offsetTop <= activationLine) currentHeading = heading.id
        }

        if (atDocumentEnd) currentHeading = entry.headings.at(-1)?.id ?? currentHeading
        setActiveHeading((current) => current === currentHeading ? current : currentHeading)
      })
    }

    syncActiveHeading()
    window.addEventListener("scroll", syncActiveHeading, { passive: true })
    window.addEventListener("resize", syncActiveHeading)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("scroll", syncActiveHeading)
      window.removeEventListener("resize", syncActiveHeading)
    }
  }, [activeItem, entry.headings])

  const copyPage = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(`# ${entry.title}\n\n${entry.markdown}`)
      setPageCopyState("copied")
    } catch {
      setPageCopyState("error")
    }
    window.setTimeout(() => setPageCopyState("idle"), 1600)
  }, [entry.markdown, entry.title])

  const scrollToHeading = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    programmaticHeadingRef.current = id
    if (scrollReleaseTimerRef.current !== null) window.clearTimeout(scrollReleaseTimerRef.current)

    setActiveHeading(id)
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
    window.history.replaceState(null, "", `#${id}`)

    if (reduceMotion) {
      programmaticHeadingRef.current = null
      return
    }

    const releaseScrollLock = () => {
      if (programmaticHeadingRef.current !== id) return
      programmaticHeadingRef.current = null
      scrollReleaseTimerRef.current = null
    }

    window.addEventListener("scrollend", releaseScrollLock, { once: true })
    scrollReleaseTimerRef.current = window.setTimeout(releaseScrollLock, 900)
  }, [])

  return (
    <div className={styles.page}>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger
          render={<Button type="button" variant="secondary" size="touch" className={styles.mobileMenuButton} />}
          aria-label="문서 메뉴 열기"
        >
          <BookOpen data-icon="inline-start" />
          문서 메뉴
        </SheetTrigger>
        <SheetContent side="bottom" data-surface="stage" className={styles.mobileSidebar}>
          <SheetHeader className={styles.mobileSidebarHeader}>
            <SheetTitle>문서 탐색</SheetTitle>
          </SheetHeader>
            <DocumentationSidebar
              sections={filteredSections}
              expandedSections={visibleExpandedSections}
              activeItem={activeItem}
              onToggle={toggleSection}
              onSelect={selectItem}
              searchQuery={query}
              onSearchQueryChange={setQuery}
              scrollPersistenceKey="docs-mobile"
              searchShortcut=""
            />
        </SheetContent>
      </Sheet>

      <div className={styles.shell}>
        <aside className={styles.sidebar}>
          <DocumentationSidebar
            sections={filteredSections}
            expandedSections={visibleExpandedSections}
            activeItem={activeItem}
            onToggle={toggleSection}
            onSelect={selectItem}
            searchQuery={query}
            onSearchQueryChange={setQuery}
            scrollPersistenceKey="docs-desktop"
          />
        </aside>

        <main className={styles.main}>
          <article className={styles.article}>
              <Breadcrumb className={styles.breadcrumb}>
                <BreadcrumbList>
                  <BreadcrumbItem><BreadcrumbLink href="/docs">문서</BreadcrumbLink></BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem><BreadcrumbLink href="/docs">{selectedMeta.sectionTitle}</BreadcrumbLink></BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem><BreadcrumbPage>{selectedMeta.title}</BreadcrumbPage></BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <header className={styles.articleHeader}>
                <h1>{entry.title}</h1>
                <p>{entry.subtitle}</p>
                <div className={styles.headerActions}>
                  <Button type="button" variant="outline" size="sm" onClick={copyPage}>
                    {pageCopyState === "copied" ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
                    <span aria-live="polite">
                      {pageCopyState === "copied"
                        ? "복사됨"
                        : pageCopyState === "error"
                          ? "복사 실패"
                          : "페이지 복사"}
                    </span>
                  </Button>
                </div>
              </header>

              {entry.content}

              <nav className={styles.prevNext} aria-label="이전 및 다음 문서">
                {previous ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    className={styles.pageNavButton}
                    onClick={() => selectItem(previous.id)}
                  >
                    <ArrowLeft data-icon="inline-start" />
                    {previous.title}
                  </Button>
                ) : <div />}
                {next && (
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    className={styles.pageNavButton}
                    onClick={() => selectItem(next.id)}
                  >
                    {next.title}
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                )}
              </nav>
          </article>
        </main>

        <aside className={styles.toc}>
          <OnThisPage
            items={entry.headings.map((heading) => ({ id: heading.id, label: heading.title, level: heading.level }))}
            activeId={activeHeading}
            onItemSelect={scrollToHeading}
          />
        </aside>
      </div>

    </div>
  )
}
