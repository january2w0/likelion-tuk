"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type ElementType, type ReactNode } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  Globe2,
  Info,
  Lightbulb,
  Menu,
  Palette,
  Search,
  ServerCog,
  Terminal,
  TriangleAlert,
  X,
  Zap,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { DocsCodeBlock } from "@/components/ui/docs-code-block"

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
  eyebrow: string
  readingTime: string
  headings: TocHeading[]
  content: (navigate: (id: string) => void) => ReactNode
}

const docSections: DocSection[] = [
  {
    id: "getting-started",
    title: "시작하기",
    eyebrow: "Start here",
    icon: BookOpen,
    items: [
      { id: "introduction", title: "소개", description: "학습 플랫폼과 커리큘럼 살펴보기" },
      { id: "environment", title: "개발 환경 설정", description: "필수 도구와 공통 환경 구성" },
      { id: "first-project", title: "첫 프로젝트 만들기", description: "아이디어를 실행 가능한 결과로" },
    ],
  },
  {
    id: "pm",
    title: "기획",
    eyebrow: "Product",
    icon: FolderKanban,
    items: [
      { id: "product-strategy", title: "제품 전략 & 기획", description: "문제 정의와 비즈니스 설계" },
      { id: "user-research", title: "사용자 리서치", description: "근거를 만드는 리서치 방법" },
    ],
  },
  {
    id: "design",
    title: "디자인",
    eyebrow: "Experience",
    icon: Palette,
    items: [
      { id: "figma-basics", title: "Figma 기초", description: "협업을 위한 인터페이스 도구" },
      { id: "design-system", title: "디자인 시스템", description: "토큰과 재사용 가능한 컴포넌트" },
      { id: "prototyping", title: "프로토타이핑", description: "아이디어를 검증하는 인터랙션" },
    ],
  },
  {
    id: "frontend",
    title: "프론트엔드",
    eyebrow: "Interface",
    icon: Code2,
    items: [
      { id: "html-css", title: "HTML & CSS 기초", description: "웹의 구조와 시각 표현" },
      { id: "javascript", title: "JavaScript 핵심", description: "인터랙션을 만드는 언어" },
      { id: "react-basics", title: "React 입문", description: "컴포넌트 기반 UI" },
      { id: "react-hooks", title: "React Hooks", description: "상태와 생명주기 관리" },
      { id: "nextjs", title: "Next.js 시작하기", description: "프로덕션 웹 프레임워크" },
      { id: "tailwind", title: "Tailwind CSS", description: "유틸리티 기반 스타일링" },
    ],
  },
  {
    id: "backend",
    title: "백엔드",
    eyebrow: "System",
    icon: Database,
    items: [
      { id: "nodejs", title: "Node.js 기초", description: "JavaScript 서버 런타임" },
      { id: "express", title: "Express.js", description: "작고 유연한 웹 프레임워크" },
      { id: "database", title: "데이터베이스 설계", description: "확장 가능한 스키마와 쿼리" },
      { id: "rest-api", title: "REST API 설계", description: "명료한 엔드포인트 아키텍처" },
      { id: "authentication", title: "인증 & 보안", description: "토큰, 세션, 권한 관리" },
    ],
  },
]

const flatItems = docSections.flatMap((section) =>
  section.items.map((item) => ({ ...item, sectionId: section.id, sectionTitle: section.title, icon: section.icon })),
)

function Callout({ type = "info", title, children }: { type?: "info" | "tip" | "warning"; title: string; children: ReactNode }) {
  const Icon = type === "warning" ? TriangleAlert : type === "tip" ? Lightbulb : Info

  return (
    <div className={cn(styles.callout, type === "warning" && styles.calloutWarning)}>
      <Icon className={styles.calloutIcon} size={16} />
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  )
}

function TrackGrid({ navigate }: { navigate: (id: string) => void }) {
  const tracks = [
    { number: "01", icon: FolderKanban, title: "기획", desc: "문제를 정의하고 팀의 방향을 설계합니다.", target: "product-strategy" },
    { number: "02", icon: Palette, title: "디자인", desc: "사람이 이해하고 사용할 수 있는 경험을 만듭니다.", target: "figma-basics" },
    { number: "03", icon: Globe2, title: "프론트엔드", desc: "아이디어를 반응하는 웹 인터페이스로 구현합니다.", target: "html-css" },
    { number: "04", icon: ServerCog, title: "백엔드", desc: "서비스를 지탱하는 데이터와 시스템을 구축합니다.", target: "nodejs" },
  ]

  return (
    <div className={styles.trackGrid}>
      {tracks.map((track) => {
        const Icon = track.icon
        return (
          <button key={track.title} type="button" className={styles.trackCard} onClick={() => navigate(track.target)}>
            <span className={styles.trackNumber}>{track.number} / TRACK</span>
            <span className={styles.trackIcon}><Icon size={17} /></span>
            <h3>{track.title}</h3>
            <p>{track.desc}</p>
          </button>
        )
      })}
    </div>
  )
}

const docContent: Record<string, ContentEntry> = {
  introduction: {
    title: "만들면서 배우는 빌더를 위한 필드 가이드.",
    subtitle: "기획에서 배포까지, 멋쟁이사자처럼 한국공학대학교의 학습과 프로젝트 경험을 하나의 흐름으로 연결합니다.",
    eyebrow: "LIKELION TUK / Learning archive",
    readingTime: "6분",
    headings: [
      { id: "overview", title: "문서의 역할", level: 2 },
      { id: "tracks", title: "4개의 트랙", level: 2 },
      { id: "how-to-use", title: "사용 방법", level: 2 },
      { id: "learning-flow", title: "학습 플로우", level: 2 },
    ],
    content: (navigate) => (
      <div className={styles.prose}>
        <div className={styles.heroPanel}>
          <div className={styles.heroCopy}>
            <span className={styles.heroIndex}>BUILD SYSTEM / 2026</span>
            <strong>배우는 순간부터 실제로 만드는 사람처럼.</strong>
            <p>읽고 끝나는 문서가 아니라, 다음 행동을 결정하고 팀의 결과물로 이어지는 실전형 학습 아카이브입니다.</p>
          </div>
          <div className={styles.orbit} aria-label="기획, 디자인, 프론트엔드, 백엔드가 연결된 학습 구조">
            <span className={styles.orbitCore}><Zap size={17} /></span>
            <span className={styles.orbitNode}>PM</span>
            <span className={styles.orbitNode}>DESIGN</span>
            <span className={styles.orbitNode}>FRONTEND</span>
            <span className={styles.orbitNode}>BACKEND</span>
          </div>
        </div>

        <section id="overview">
          <h2 data-index="01">문서의 역할</h2>
          <p>
            이곳은 트랙별 세션 자료를 나열하는 저장소가 아닙니다. <strong>무엇을 먼저 배우고, 왜 배우며,
            다음에는 무엇을 만들어야 하는지</strong> 판단할 수 있도록 커리큘럼과 실습 자료를 연결한 학습 시스템입니다.
          </p>
          <p>
            각 문서는 <code>개념 이해 → 작은 실습 → 팀 프로젝트 적용</code>의 리듬을 따릅니다. 처음 방문했다면
            개발 환경을 구성한 뒤 자신의 트랙을 선택해 순서대로 진행하세요.
          </p>
          <Callout type="tip" title="3분 안에 시작하기">
            처음이라면 개발 환경 설정에서 공통 도구를 준비하세요. 이미 준비되어 있다면 아래에서 트랙을 바로 선택할 수 있습니다.
          </Callout>
        </section>

        <section id="tracks">
          <h2 data-index="02">4개의 트랙</h2>
          <p>서로 다른 역할을 학습하지만 프로젝트에서는 하나의 제품을 중심으로 연결됩니다. 카드를 선택하면 해당 트랙의 첫 문서로 이동합니다.</p>
          <TrackGrid navigate={navigate} />
        </section>

        <section id="how-to-use">
          <h2 data-index="03">사용 방법</h2>
          <p>정보를 찾는 시간보다 만들고 검증하는 시간에 집중할 수 있도록 탐색 구조를 단순하게 구성했습니다.</p>
          <h3>빠르게 찾기</h3>
          <ul>
            <li><strong>⌘ K 또는 Ctrl K</strong>로 어느 화면에서든 문서를 검색합니다.</li>
            <li>좌측에서는 트랙과 학습 순서를, 우측에서는 현재 문서의 목차를 확인합니다.</li>
            <li>하단 이전·다음 버튼을 사용하면 커리큘럼 순서가 끊기지 않습니다.</li>
          </ul>
          <h3>읽으면서 실행하기</h3>
          <ul>
            <li><code>코드</code>와 명령어는 복사 버튼을 사용해 바로 실행할 수 있습니다.</li>
            <li>팁과 주의사항은 실제 프로젝트에서 자주 만나는 판단 기준을 설명합니다.</li>
            <li>각 개념은 팀 프로젝트에서 적용할 수 있는 작은 결과물로 마무리합니다.</li>
          </ul>
        </section>

        <section id="learning-flow">
          <h2 data-index="04">학습 플로우</h2>
          <p>모든 트랙은 같은 네 단계로 움직입니다. 직무가 달라도 팀이 일하는 리듬은 공유합니다.</p>
          <ol>
            <li><strong>Foundation</strong> — 언어와 도구의 핵심 원리를 익힙니다.</li>
            <li><strong>Practice</strong> — 작은 기능과 화면을 혼자 완성합니다.</li>
            <li><strong>Collaboration</strong> — Git과 문서를 기반으로 팀의 작업을 연결합니다.</li>
            <li><strong>Ship</strong> — 실제 사용 가능한 프로젝트를 배포하고 회고합니다.</li>
          </ol>
          <blockquote>가장 좋은 학습 기록은 설명할 수 있는 코드와 실제로 작동하는 결과물입니다.</blockquote>
        </section>
      </div>
    ),
  },
  environment: {
    title: "개발 환경 설정",
    subtitle: "팀이 같은 문제에 집중할 수 있도록 공통 도구와 작업 환경을 먼저 맞춥니다.",
    eyebrow: "Getting started / 02",
    readingTime: "8분",
    headings: [
      { id: "prerequisites", title: "사전 준비", level: 2 },
      { id: "core-tools", title: "필수 도구", level: 2 },
      { id: "vscode-setup", title: "VS Code 설정", level: 2 },
      { id: "verify-install", title: "설치 확인", level: 2 },
    ],
    content: () => (
      <div className={styles.prose}>
        <section id="prerequisites">
          <h2 data-index="01">사전 준비</h2>
          <p>설치를 시작하기 전에 운영체제와 하드웨어 환경을 확인하세요. 모든 트랙은 같은 기본 환경을 사용합니다.</p>
          <ul>
            <li>운영체제: <strong>Windows 10+</strong>, <strong>macOS 12+</strong>, 또는 <strong>Ubuntu 20.04+</strong></li>
            <li>패키지와 설치 파일을 내려받기 위한 안정적인 인터넷 연결</li>
            <li>최소 <code>8GB</code> 이상의 RAM과 10GB 이상의 여유 공간</li>
          </ul>
        </section>

        <section id="core-tools">
          <h2 data-index="02">필수 도구</h2>
          <p>아래 세 가지 도구는 모든 세션과 팀 프로젝트에서 공통으로 사용합니다.</p>
          <div className={styles.toolList}>
            {[
              { icon: Terminal, name: "Visual Studio Code", desc: "코드 작성, 확장 기능, 팀 설정을 한곳에서 관리합니다.", url: "https://code.visualstudio.com/" },
              { icon: ServerCog, name: "Node.js LTS", desc: "프론트엔드 도구와 JavaScript 서버를 실행하는 공통 런타임입니다.", url: "https://nodejs.org/" },
              { icon: Code2, name: "Git", desc: "작업 이력을 기록하고 팀의 코드를 안전하게 합칩니다.", url: "https://git-scm.com/" },
            ].map((tool) => {
              const Icon = tool.icon
              return (
                <a className={styles.toolRow} href={tool.url} target="_blank" rel="noreferrer" key={tool.name}>
                  <span className={styles.toolRowIcon}><Icon size={16} /></span>
                  <div><h3>{tool.name}</h3><p>{tool.desc}</p></div>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )
            })}
          </div>
          <Callout type="warning" title="LTS 버전을 선택하세요">
            Node.js의 Current 버전은 일부 라이브러리와 호환되지 않을 수 있습니다. 팀 프로젝트에서는 LTS 버전을 기준으로 맞춥니다.
          </Callout>
        </section>

        <section id="vscode-setup">
          <h2 data-index="03">VS Code 설정</h2>
          <p>코드 포맷과 기본 편집 규칙을 맞추면 불필요한 리뷰와 충돌을 줄일 수 있습니다.</p>
          <DocsCodeBlock
            className="my-6"
            filename="extensions.txt"
            code={`ES7+ React/Redux/React-Native snippets\nPrettier - Code formatter\nESLint\nTailwind CSS IntelliSense\nAuto Rename Tag\nGitLens`}
          />
          <h3>워크스페이스 기본 설정</h3>
          <DocsCodeBlock
            className="my-6"
            filename=".vscode/settings.json"
            code={`{\n  "editor.formatOnSave": true,\n  "editor.defaultFormatter": "esbenp.prettier-vscode",\n  "editor.tabSize": 2,\n  "editor.wordWrap": "on"\n}`}
          />
          <Callout title="팀 설정을 저장소에 포함하세요">
            개인 취향과 무관한 포맷·린트 규칙은 .vscode 폴더에 저장해 모든 팀원이 같은 환경을 사용하도록 합니다.
          </Callout>
        </section>

        <section id="verify-install">
          <h2 data-index="04">설치 확인</h2>
          <p>터미널을 새로 열고 아래 명령을 실행합니다. 네 줄 모두 버전 번호를 출력하면 준비가 끝났습니다.</p>
          <DocsCodeBlock
            className="my-6"
            filename="Terminal"
            code={`node --version    # v20 이상 권장\nnpm --version     # v10 이상\ngit --version     # v2 이상\ncode --version    # VS Code 확인`}
          />
          <p>명령을 찾을 수 없다는 메시지가 나오면 앱을 재시작한 뒤 다시 시도하세요. 문제가 계속되면 운영진 또는 트랙장에게 설치 화면과 오류 메시지를 함께 공유합니다.</p>
        </section>
      </div>
    ),
  },
}

function SidebarSection({ section, expanded, activeItem, onToggle, onSelect }: {
  section: DocSection
  expanded: boolean
  activeItem: string
  onToggle: () => void
  onSelect: (id: string) => void
}) {
  const Icon = section.icon

  return (
    <div>
      <button
        type="button"
        className={cn(styles.sectionButton, expanded && styles.sectionButtonActive)}
        onClick={onToggle}
        aria-expanded={expanded}
      >
        <span className={styles.sectionTitle}><Icon size={14} /><span>{section.title}</span></span>
        <span className="flex items-center gap-2">
          <span className={styles.sectionCount}>{String(section.items.length).padStart(2, "0")}</span>
          <ChevronDown size={12} className={cn("transition-transform", expanded && "rotate-180")} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className={styles.itemList}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {section.items.map((item) => (
              <button
                type="button"
                key={item.id}
                className={cn(styles.itemButton, item.id === activeItem && styles.itemButtonActive)}
                onClick={() => onSelect(item.id)}
              >
                {item.title}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function SidebarContent({ expandedSections, activeItem, onToggle, onSelect, onOpenSearch }: {
  expandedSections: ReadonlySet<string>
  activeItem: string
  onToggle: (id: string) => void
  onSelect: (id: string) => void
  onOpenSearch: () => void
}) {
  return (
    <div className={styles.sidebarInner}>
      <button type="button" className={styles.sidebarSearchButton} onClick={onOpenSearch}>
        <Search size={14} />
        <span>문서 검색</span>
        <kbd>⌘ K</kbd>
      </button>
      {docSections.map((section) => (
        <SidebarSection
          key={section.id}
          section={section}
          expanded={expandedSections.has(section.id)}
          activeItem={activeItem}
          onToggle={() => onToggle(section.id)}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}

export default function DocsPage() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    () => new Set(docSections.map((section) => section.id)),
  )
  const [activeItem, setActiveItem] = useState("introduction")
  const [activeHeading, setActiveHeading] = useState("overview")
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [pageCopied, setPageCopied] = useState(false)
  const programmaticHeadingRef = useRef<string | null>(null)
  const scrollReleaseTimerRef = useRef<number | null>(null)

  const selectedMeta = flatItems.find((item) => item.id === activeItem) ?? flatItems[0]
  const currentIndex = flatItems.findIndex((item) => item.id === activeItem)
  const currentContent = docContent[activeItem]

  const fallbackContent: ContentEntry = useMemo(() => ({
    title: selectedMeta.title,
    subtitle: selectedMeta.description,
    eyebrow: `${selectedMeta.sectionTitle} / Coming next`,
    readingTime: "준비 중",
    headings: [],
    content: () => (
      <div className="py-20 text-center">
        <FileText className="mx-auto mb-5 text-[#8bddea]" size={28} />
        <p className="text-sm text-[#8da0a7]">이 문서는 커리큘럼과 함께 업데이트될 예정입니다.</p>
        <p className="mt-2 text-xs text-[#53656c]">다른 문서를 탐색하거나 검색을 이용해 주세요.</p>
      </div>
    ),
  }), [selectedMeta.description, selectedMeta.sectionTitle, selectedMeta.title])

  const entry = currentContent ?? fallbackContent
  const previous = currentIndex > 0 ? flatItems[currentIndex - 1] : null
  const next = currentIndex < flatItems.length - 1 ? flatItems[currentIndex + 1] : null

  const searchResults = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("ko")
    if (!normalized) return flatItems.slice(0, 8)
    return flatItems.filter((item) =>
      `${item.title} ${item.description} ${item.sectionTitle}`.toLocaleLowerCase("ko").includes(normalized),
    )
  }, [query])

  const selectItem = useCallback((id: string) => {
    const target = flatItems.find((item) => item.id === id)
    if (target) {
      setExpandedSections((current) => {
        if (current.has(target.sectionId)) return current
        const next = new Set(current)
        next.add(target.sectionId)
        return next
      })
    }
    setActiveItem(id)
    setActiveHeading(docContent[id]?.headings[0]?.id ?? "")
    setMobileOpen(false)
    setSearchOpen(false)
    setQuery("")
  }, [])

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
        setSearchOpen((open) => !open)
      }
      if (event.key === "Escape") {
        setSearchOpen(false)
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
    await navigator.clipboard.writeText(`${entry.title}\n${window.location.href}`)
    setPageCopied(true)
    window.setTimeout(() => setPageCopied(false), 1600)
  }, [entry.title])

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
      <button
        type="button"
        className={styles.mobileMenuButton}
        onClick={() => setMobileOpen((open) => !open)}
        aria-label={mobileOpen ? "문서 메뉴 닫기" : "문서 메뉴 열기"}
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <X size={17} /> : <Menu size={17} />}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.aside className={styles.mobileSidebar} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <SidebarContent
              expandedSections={expandedSections}
              activeItem={activeItem}
              onToggle={toggleSection}
              onSelect={selectItem}
              onOpenSearch={() => { setSearchOpen(true); setMobileOpen(false) }}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      <div className={styles.shell}>
        <aside className={styles.sidebar}>
          <SidebarContent
            expandedSections={expandedSections}
            activeItem={activeItem}
            onToggle={toggleSection}
            onSelect={selectItem}
            onOpenSearch={() => { setSearchOpen(true); setMobileOpen(false) }}
          />
        </aside>

        <main className={styles.main}>
          <AnimatePresence mode="wait">
            <motion.article
              key={activeItem}
              className={styles.article}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.breadcrumb}>
                <span>DOCS</span><ChevronRight size={11} /><span>{selectedMeta.sectionTitle.toUpperCase()}</span><ChevronRight size={11} /><span className="text-[#a8bbc1]">{selectedMeta.title}</span>
              </div>
              <header className={styles.articleHeader}>
                <h1>{entry.title}</h1>
                <p>{entry.subtitle}</p>
                <div className={styles.headerActions}>
                  {activeItem === "introduction" && (
                    <button type="button" className={styles.primaryAction} onClick={() => selectItem("environment")}>
                      3분 만에 시작하기 <ArrowRight size={14} />
                    </button>
                  )}
                  <button type="button" className={styles.quietAction} onClick={copyPage}>
                    {pageCopied ? <Check size={14} /> : <Copy size={14} />}{pageCopied ? "복사됨" : "페이지 복사"}
                  </button>
                </div>
              </header>

              {entry.content(selectItem)}

              <nav className={styles.prevNext} aria-label="이전 및 다음 문서">
                {previous ? (
                  <button type="button" className={styles.pageNavButton} onClick={() => selectItem(previous.id)}>
                    <span>Previous</span><ArrowLeft className="mr-2 inline" size={13} />{previous.title}
                  </button>
                ) : <div />}
                {next && (
                  <button type="button" className={styles.pageNavButton} onClick={() => selectItem(next.id)}>
                    <span>Next</span>{next.title}<ArrowRight className="ml-2 inline" size={13} />
                  </button>
                )}
              </nav>
            </motion.article>
          </AnimatePresence>
        </main>

        <aside className={styles.toc}>
          <div className={styles.tocInner}>
            <div className={styles.tocTitle}>On this page</div>
            <nav>
              {entry.headings.map((heading) => (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  className={cn(styles.tocLink, activeHeading === heading.id && styles.tocLinkActive, heading.level === 3 && "pl-5")}
                  aria-current={activeHeading === heading.id ? "location" : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToHeading(heading.id)
                  }}
                >
                  {heading.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div className={styles.searchOverlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setSearchOpen(false)}>
            <motion.div
              className={styles.searchDialog}
              role="dialog"
              aria-modal="true"
              aria-label="문서 검색"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className={styles.searchInputWrap}>
                <Search size={17} className="text-[#8bddea]" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className={styles.searchInput}
                  placeholder="트랙, 기술, 문서 이름으로 검색하세요"
                />
                <button type="button" onClick={() => setSearchOpen(false)} aria-label="검색 닫기"><X size={15} /></button>
              </div>
              <div className={styles.searchResults}>
                {searchResults.length ? searchResults.map((result) => {
                  const Icon = result.icon
                  return (
                    <button type="button" className={styles.searchResult} key={result.id} onClick={() => selectItem(result.id)}>
                      <span className={styles.searchResultIcon}><Icon size={14} /></span>
                      <span><strong>{result.title}</strong><small>{result.sectionTitle} · {result.description}</small></span>
                      <ArrowRight size={13} />
                    </button>
                  )
                }) : <div className={styles.searchEmpty}>일치하는 문서를 찾지 못했습니다.</div>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
