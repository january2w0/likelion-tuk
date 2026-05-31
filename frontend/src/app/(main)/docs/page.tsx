"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import {
  ChevronRight,
  Book,
  Code,
  Database,
  Palette,
  Lightbulb,
  Terminal,
  Layers,
  Globe,
  Server,
  Menu,
  X,
  FolderOpen,
  Copy,
  Check,
  ExternalLink,
  ChevronDown,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/* ─── 타입 정의 ─── */
type DocSection = {
  id: string
  title: string
  icon: React.ElementType
  items: DocItem[]
}

type DocItem = {
  id: string
  title: string
  description?: string
}

type TocHeading = {
  id: string
  title: string
  level: number
}

/* ─── 사이드바 네비게이션 데이터 ─── */
const docSections: DocSection[] = [
  {
    id: "getting-started",
    title: "시작하기",
    icon: Book,
    items: [
      { id: "introduction", title: "소개", description: "학습 플랫폼 개요" },
      { id: "environment", title: "개발 환경 설정", description: "필수 도구 설치" },
      { id: "first-project", title: "첫 프로젝트 만들기", description: "단계별 가이드" },
    ],
  },
  {
    id: "pm",
    title: "기획",
    icon: FolderOpen,
    items: [
      { id: "product-strategy", title: "제품 전략 & 기획", description: "비즈니스 설계" },
      { id: "user-research", title: "사용자 리서치", description: "데이터 기반 인사이트" },
    ],
  },
  {
    id: "design",
    title: "디자인",
    icon: Palette,
    items: [
      { id: "figma-basics", title: "Figma 기초", description: "인터페이스 툴" },
      { id: "design-system", title: "디자인 시스템", description: "토큰과 컴포넌트" },
      { id: "prototyping", title: "프로토타이핑", description: "인터랙션 플로우" },
    ],
  },
  {
    id: "frontend",
    title: "프론트엔드",
    icon: Code,
    items: [
      { id: "html-css", title: "HTML & CSS 기초", description: "마크업과 스타일링" },
      { id: "javascript", title: "JavaScript 핵심", description: "언어 기본기" },
      { id: "react-basics", title: "React 입문", description: "컴포넌트 패턴" },
      { id: "react-hooks", title: "React Hooks", description: "상태 관리" },
      { id: "nextjs", title: "Next.js 시작하기", description: "풀스택 프레임워크" },
      { id: "tailwind", title: "Tailwind CSS", description: "유틸리티 스타일링" },
    ],
  },
  {
    id: "backend",
    title: "백엔드",
    icon: Database,
    items: [
      { id: "nodejs", title: "Node.js 기초", description: "서버 런타임" },
      { id: "express", title: "Express.js", description: "웹 프레임워크" },
      { id: "database", title: "데이터베이스 설계", description: "스키마와 쿼리" },
      { id: "rest-api", title: "REST API 설계", description: "엔드포인트 아키텍처" },
      { id: "authentication", title: "인증 & 보안", description: "토큰과 세션" },
    ],
  },
]

/* ─── 코드 블록 컴포넌트 ─── */
function CodeBlock({ code, filename }: { code: string; language?: string; filename?: string }) {
  const [copied, setCopied] = useState(false)
  const lines = code.split("\n")

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [code])

  return (
    <div className="group rounded-lg border border-white/[0.06] bg-[#0c0d12] overflow-hidden my-5">
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06]">
          <span className="text-[11px] font-mono text-muted-foreground/40">{filename}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-[11px] text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors duration-[var(--duration-fast)] cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3 text-secondary" /> : <Copy className="w-3 h-3" />}
            {copied ? "복사됨" : "복사"}
          </button>
        </div>
      )}
      <div className="relative">
        <pre className="p-4 overflow-x-auto text-[13px] leading-[1.7] font-mono selection:bg-primary/20">
          <code>{lines.map((line, i) => (
            <span key={i} className="flex">
              <span className="inline-block w-8 shrink-0 text-right pr-4 text-muted-foreground/20 select-none">{i + 1}</span>
              <span className="text-muted-foreground/70">{line}</span>
            </span>
          ))}</code>
        </pre>
        {!filename && (
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 p-1.5 rounded-md bg-white/[0.03] border border-white/[0.06] opacity-0 group-hover:opacity-100 transition-opacity duration-[var(--duration-fast)] cursor-pointer hover:bg-white/[0.06]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-secondary" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground/40" />}
          </button>
        )}
      </div>
    </div>
  )
}

/* ─── 콜아웃 컴포넌트 ─── */
function Callout({ type = "info", title, children }: { type?: "info" | "tip" | "warning"; title?: string; children: React.ReactNode }) {
  const styles = {
    info: {
      border: "border-primary/15",
      bg: "bg-primary/[0.03]",
      accent: "bg-primary",
      titleColor: "text-primary",
    },
    tip: {
      border: "border-secondary/15",
      bg: "bg-secondary/[0.03]",
      accent: "bg-secondary",
      titleColor: "text-secondary",
    },
    warning: {
      border: "border-amber-500/15",
      bg: "bg-amber-500/[0.03]",
      accent: "bg-amber-400",
      titleColor: "text-amber-400",
    },
  }

  const style = styles[type]

  return (
    <div className={cn("relative rounded-lg border pl-5 pr-4 py-4 my-6 overflow-hidden", style.border, style.bg)}>
      <div className={cn("absolute left-0 top-0 bottom-0 w-[3px]", style.accent)} />
      <div>
        {title && <p className={cn("text-[13px] font-semibold mb-1.5", style.titleColor)}>{title}</p>}
        <div className="text-[13px] text-muted-foreground/70 leading-[1.7]">{children}</div>
      </div>
    </div>
  )
}

/* ─── 문서 콘텐츠 데이터 — 마크다운 스타일 ─── */
const docContent: Record<string, { title: string; subtitle?: string; headings: TocHeading[]; content: React.ReactNode }> = {
  introduction: {
    title: "소개",
    subtitle: "멋쟁이사자처럼 한국공학대학교 학습 가이드에 오신 것을 환영합니다.",
    headings: [
      { id: "overview", title: "개요", level: 2 },
      { id: "tracks", title: "트랙 소개", level: 2 },
      { id: "how-to-use", title: "사용 방법", level: 2 },
      { id: "learning-flow", title: "학습 플로우", level: 2 },
    ],
    content: (
      <div className="doc-prose">
        <section id="overview">
          <h2>개요</h2>
          <p>
            이 문서는 부원들이 트랙별 학습을 진행하면서 참고할 수 있는 <strong>유기적인 로드맵과
            리소스</strong>들을 모아놓은 전용 학습 아카이브입니다. 각 트랙의 핵심 개념부터
            실무 활용 가이드라인까지 체계적으로 수록되어 있습니다.
          </p>
          <p>
            모든 문서는 <code>기초 → 심화 → 실전</code> 순서로 구성되어 있으며,
            각 단계별로 필요한 선수 지식과 학습 목표를 명시하고 있습니다.
          </p>

          <Callout type="tip" title="학습 꿀팁">
            좌측 사이드바에서 원하는 트랙의 세부 문서를 클릭해 보세요.
            각 개념의 에센스부터 실무 활용 가이드라인까지 꼼꼼히 수록되어 있습니다.
          </Callout>
        </section>

        <section id="tracks">
          <h2>트랙 소개</h2>
          <p>
            멋쟁이사자처럼 한국공학대학교는 <strong>4개의 전문 트랙</strong>으로 운영됩니다.
            각 트랙은 고유한 커리큘럼과 프로젝트 기반 학습으로 구성됩니다.
          </p>

          <div className="not-doc-prose grid gap-px sm:grid-cols-2 my-6 rounded-lg border border-white/[0.06] overflow-hidden">
            {[
              { icon: Globe, title: "프론트엔드", desc: "사용자가 마주하는 화면을 설계합니다. HTML/CSS 기초부터 React, Next.js까지 학습합니다.", gradient: "from-primary to-track-frontend-end" },
              { icon: Server, title: "백엔드", desc: "안정적인 비즈니스 로직과 데이터를 처리합니다. Node.js, Express, 데이터베이스를 배웁니다.", gradient: "from-secondary to-track-backend-end" },
              { icon: FolderOpen, title: "기획 (PM)", desc: "서비스의 가치와 방향성을 결정합니다. 데이터 기반 리서치와 비즈니스 설계를 학습합니다.", gradient: "from-track-design to-track-design-end" },
              { icon: Palette, title: "디자인", desc: "사용자 관점의 경험을 설계합니다. Figma 디자인 시스템과 프로토타이핑을 학습합니다.", gradient: "from-track-design-end to-primary" },
            ].map((track) => (
              <div key={track.title} className="relative bg-card/15 p-5 transition-colors duration-[var(--duration-fast)] hover:bg-card/30">
                <div className={cn("absolute top-0 left-0 right-0 h-px bg-gradient-to-r opacity-30", track.gradient)} />
                <div className="flex items-center gap-2.5 mb-2">
                  <track.icon className="w-4 h-4 text-muted-foreground/40" />
                  <h3 className="text-[13px] font-semibold text-foreground">{track.title}</h3>
                </div>
                <p className="text-[12px] text-muted-foreground/50 leading-relaxed">{track.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-to-use">
          <h2>사용 방법</h2>
          <p>이 문서를 효과적으로 활용하기 위한 가이드입니다.</p>

          <h3>네비게이션</h3>
          <ul>
            <li>좌측 <strong>사이드바</strong>에서 원하는 트랙과 문서를 선택합니다.</li>
            <li>우측 <strong>목차(On this page)</strong>에서 문서 내 섹션으로 빠르게 이동할 수 있습니다.</li>
            <li>하단의 <strong>이전/다음</strong> 버튼으로 순차적으로 학습할 수 있습니다.</li>
          </ul>

          <h3>문서 표기법</h3>
          <p>문서에서 사용되는 표기법입니다.</p>
          <ul>
            <li><code>코드</code> — 인라인 코드, 명령어, 파일명을 나타냅니다.</li>
            <li><strong>볼드 텍스트</strong> — 핵심 개념이나 중요 키워드를 강조합니다.</li>
            <li><em>이탤릭 텍스트</em> — 용어 정의나 보충 설명에 사용됩니다.</li>
          </ul>

          <Callout type="info" title="팁">
            각 문서 하단에는 관련 링크와 추가 학습 자료가 안내되어 있습니다.
          </Callout>
        </section>

        <section id="learning-flow">
          <h2>학습 플로우</h2>
          <p>
            각 트랙은 <strong>기초 → 심화 → 프로젝트</strong> 순서로 진행됩니다.
            세션 학습과 자기주도 학습을 병행하며, 프로젝트 기반의 실전 경험을 쌓습니다.
          </p>

          <ol>
            <li><strong>기초 학습</strong> — 핵심 개념과 문법을 익히는 기초 커리큘럼</li>
            <li><strong>심화 학습</strong> — 실무 패턴과 아키텍처를 학습하는 심화 과정</li>
            <li><strong>팀 프로젝트</strong> — 실제 서비스를 기획하고 개발하는 팀 프로젝트</li>
            <li><strong>해커톤 &amp; 데모데이</strong> — 프로젝트 발표와 외부 해커톤 참가</li>
          </ol>

          <blockquote>
            <p>
              &ldquo;가장 좋은 학습은 직접 만들어보는 것입니다.&rdquo; — 멋쟁이사자처럼 한국공학대학교는
              이론보다 <strong>실전 프로젝트</strong>를 통한 학습을 지향합니다.
            </p>
          </blockquote>

          <hr />

          <p>
            각 트랙의 세부 커리큘럼은 좌측 사이드바에서 확인할 수 있습니다.
            <strong>시작하기 &gt; 개발 환경 설정</strong>부터 순서대로 진행하는 것을 권장합니다.
          </p>
        </section>
      </div>
    ),
  },

  environment: {
    title: "개발 환경 설정",
    subtitle: "효율적이고 일관된 코딩 경험을 위해 표준 개발 도구들을 설치하고 환경을 설정합니다.",
    headings: [
      { id: "prerequisites", title: "사전 준비", level: 2 },
      { id: "core-tools", title: "필수 도구", level: 2 },
      { id: "vscode-setup", title: "VS Code 설정", level: 2 },
      { id: "verify-install", title: "설치 확인", level: 2 },
    ],
    content: (
      <div className="doc-prose">
        <section id="prerequisites">
          <h2>사전 준비</h2>
          <p>
            개발 환경 설정을 시작하기 전에 아래 사항을 확인하세요.
          </p>
          <ul>
            <li>운영체제: <strong>Windows 10+</strong>, <strong>macOS 12+</strong>, 또는 <strong>Ubuntu 20.04+</strong></li>
            <li>인터넷 연결이 필요합니다 <em>(설치 파일 다운로드)</em></li>
            <li>최소 <code>8GB</code> 이상의 RAM을 권장합니다</li>
          </ul>
        </section>

        <section id="core-tools">
          <h2>필수 도구</h2>
          <p>
            아래 세 가지 도구는 <strong>모든 트랙에서 공통</strong>으로 사용합니다. 각 링크를 통해 최신 버전을 설치하세요.
          </p>

          <div className="not-doc-prose flex flex-col gap-px my-6 rounded-lg border border-white/[0.06] overflow-hidden">
            {[
              { icon: Terminal, name: "Visual Studio Code", desc: "전 세계 개발자들이 사용하는 코드 에디터입니다.", url: "https://code.visualstudio.com/" },
              { icon: Layers, name: "Node.js", desc: "서버 및 프론트엔드 도구를 실행하기 위한 JavaScript 런타임. LTS 버전 권장.", url: "https://nodejs.org/" },
              { icon: Code, name: "Git", desc: "이력 관리와 협업을 위한 분산 버전 관리 시스템입니다.", url: "https://git-scm.com/" },
            ].map((tool) => (
              <div key={tool.name} className="flex items-center gap-4 px-5 py-4 bg-card/15 transition-colors duration-[var(--duration-fast)] hover:bg-card/30">
                <tool.icon className="w-4 h-4 text-muted-foreground/40 shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-[13px] font-medium text-foreground">{tool.name}</h3>
                  <p className="text-[12px] text-muted-foreground/50 leading-relaxed">{tool.desc}</p>
                </div>
                <a href={tool.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground/25 hover:text-primary transition-colors duration-[var(--duration-fast)] shrink-0">
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          <Callout type="warning" title="주의">
            Node.js는 반드시 <strong>LTS(Long Term Support)</strong> 버전을 설치하세요.
            최신 <code>Current</code> 버전은 일부 패키지와 호환 문제가 발생할 수 있습니다.
          </Callout>
        </section>

        <section id="vscode-setup">
          <h2>VS Code 설정</h2>
          <p>
            다음 확장 기능을 설치하면 개발 생산성을 크게 높일 수 있습니다.
          </p>

          <CodeBlock
            filename="권장 확장 기능"
            code={`ES7+ React/Redux/React-Native snippets
Prettier - Code formatter
ESLint
Tailwind CSS IntelliSense
Auto Rename Tag
GitLens`}
          />

          <h3>필수 설정</h3>
          <p>
            VS Code의 <code>settings.json</code>에 아래 설정을 추가하는 것을 권장합니다.
          </p>

          <CodeBlock
            filename="settings.json"
            code={`{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.tabSize": 2,
  "editor.wordWrap": "on"
}`}
          />

          <Callout type="info" title="설정 동기화">
            VS Code의 <strong>Settings Sync</strong> 기능을 사용하면 팀원들과 동일한 개발 환경을 유지할 수 있습니다.
          </Callout>
        </section>

        <section id="verify-install">
          <h2>설치 확인</h2>
          <p>
            터미널에서 다음 명령어를 실행하여 모든 도구가 정상적으로 설치되었는지 확인합니다.
          </p>

          <CodeBlock
            filename="Terminal"
            code={`node --version    # v20.x 이상 권장
npm --version     # v10.x 이상
git --version     # v2.x 이상
code --version    # VS Code 버전 확인`}
          />

          <p>
            모든 명령이 버전 번호를 출력하면 설치가 완료된 것입니다.
            문제가 발생하면 각 도구의 공식 문서를 참고하거나, <strong>Slack 채널</strong>에서 질문해 주세요.
          </p>
        </section>
      </div>
    ),
  },
}

/* ─── 사이드바 섹션 컴포넌트 ─── */
function SidebarSection({
  section,
  isExpanded,
  activeItem,
  onSectionClick,
  onItemClick,
}: {
  section: DocSection
  isExpanded: boolean
  activeItem: string
  onSectionClick: () => void
  onItemClick: (id: string) => void
}) {
  return (
    <div>
      <button
        onClick={onSectionClick}
        className={cn(
          "w-full flex items-center justify-between gap-2 px-2.5 py-[7px] rounded-md text-[13px] transition-colors duration-[var(--duration-fast)] cursor-pointer",
          isExpanded
            ? "text-foreground"
            : "text-muted-foreground/70 hover:text-foreground"
        )}
      >
        <div className="flex items-center gap-2">
          <section.icon className="w-[14px] h-[14px] opacity-50" />
          <span className="font-medium">{section.title}</span>
        </div>
        <ChevronDown
          className={cn(
            "w-3 h-3 text-muted-foreground/30 transition-transform duration-[var(--duration-fast)]",
            isExpanded && "rotate-180"
          )}
        />
      </button>

      {isExpanded && (
        <div className="mt-px ml-[18px] border-l border-white/[0.06] pl-2.5 py-0.5 space-y-px animate-reveal">
          {section.items.map((item) => (
            <button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={cn(
                "w-full text-left px-2 py-[5px] rounded text-[13px] transition-all duration-[var(--duration-fast)] cursor-pointer",
                activeItem === item.id
                  ? "text-foreground font-medium"
                  : "text-muted-foreground/50 hover:text-muted-foreground"
              )}
            >
              {item.title}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ─── TOC 컴포넌트 — 레퍼런스 이미지 스타일 (좌측 수직 바 + 활성 인디케이터) ─── */
function TableOfContents({ headings, activeHeading }: { headings: TocHeading[]; activeHeading: string }) {
  if (!headings.length) return null

  return (
    <div>
      <nav className="relative">
        {/* 수직 가이드 라인 */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-white/[0.06]" />

        <div className="flex flex-col">
          {headings.map((heading) => {
            const isActive = activeHeading === heading.id
            return (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                className={cn(
                  "relative block pl-4 py-2 text-[13px] leading-snug transition-colors duration-[var(--duration-fast)]",
                  heading.level === 3 && "pl-7",
                  isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground/40 hover:text-muted-foreground/70"
                )}
              >
                {/* 활성 인디케이터 바 */}
                <div
                  className={cn(
                    "absolute left-0 top-1 bottom-1 w-px transition-all duration-[var(--duration-normal)] ease-[var(--ease-spring)]",
                    isActive
                      ? "bg-foreground"
                      : "bg-transparent"
                  )}
                />
                {heading.title}
              </a>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

/* ─── 메인 페이지 ─── */
export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("getting-started")
  const [activeItem, setActiveItem] = useState("introduction")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeHeading, setActiveHeading] = useState("")
  const contentRef = useRef<HTMLDivElement>(null)

  const currentContent = docContent[activeItem] || {
    title: "문서를 선택하세요",
    subtitle: "좌측 사이드바에서 원하시는 트랙 문서를 선택해주세요.",
    headings: [],
    content: (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-10 h-10 rounded-lg border border-white/[0.06] flex items-center justify-center mb-4">
          <Book className="w-5 h-5 text-muted-foreground/30" />
        </div>
        <p className="text-[13px] text-muted-foreground/40 max-w-[280px] leading-relaxed">
          좌측 사이드바에서 학습할 문서를 선택하세요.
        </p>
      </div>
    ),
  }

  const currentSectionItems = docSections.find(s => s.id === activeSection)?.items || []
  const currentItemIndex = currentSectionItems.findIndex(i => i.id === activeItem)

  /* 스크롤 기반 TOC 하이라이트 */
  useEffect(() => {
    const headings = currentContent.headings || []
    if (!headings.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id)
          }
        })
      },
      { root: null, rootMargin: "-120px 0px -60% 0px", threshold: 0 }
    )

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [activeItem, currentContent.headings])

  /* 콘텐츠 변경 시 스크롤 리셋 */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [activeItem])

  const handleItemClick = useCallback(
    (itemId: string) => {
      setActiveItem(itemId)
      setSidebarOpen(false)
    },
    []
  )

  const handleSectionClick = useCallback(
    (sectionId: string) => {
      if (activeSection === sectionId) {
        setActiveSection("")
      } else {
        setActiveSection(sectionId)
      }
    },
    [activeSection]
  )

  return (
    <div className="min-h-screen pt-16 bg-[#08090d] flex">

      {/* ─── 모바일 사이드바 토글 ─── */}
      <div className="lg:hidden fixed top-20 left-4 z-40">
        <Button
          variant="outline"
          size="icon"
          className="bg-[#08090d]/90 border border-white/[0.08] backdrop-blur-md text-foreground rounded-lg active:scale-[var(--scale-press)]"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* ─── 사이드바 — 독립 스크롤 ─── */}
      <aside
        className={cn(
          "fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-[240px] border-r border-white/[0.06] bg-[#08090d] overflow-y-auto transition-transform duration-[var(--duration-normal)] ease-[var(--ease-spring)] lg:translate-x-0 shrink-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <nav className="px-3 py-5">
          <div className="mb-5 px-2.5">
            <span className="text-[13px] font-semibold text-foreground">Docs</span>
          </div>
          <div className="h-px bg-white/[0.06] mb-3 mx-2.5" />
          <div className="space-y-0.5">
            {docSections.map((section) => (
              <SidebarSection
                key={section.id}
                section={section}
                isExpanded={activeSection === section.id}
                activeItem={activeItem}
                onSectionClick={() => handleSectionClick(section.id)}
                onItemClick={handleItemClick}
              />
            ))}
          </div>
        </nav>
      </aside>

      {/* ─── 메인 콘텐츠 — 독립 스크롤 ─── */}
      <main ref={contentRef} className="flex-1 min-w-0">
        <div className="max-w-[860px] mx-auto px-8 sm:px-10 lg:px-14 py-10 lg:py-12">

          {/* 브레드크럼 */}
          <div className="flex items-center gap-1.5 text-[12px] text-muted-foreground/40 mb-8">
            <Link href="/docs" className="hover:text-muted-foreground/70 transition-colors duration-[var(--duration-fast)]">
              Docs
            </Link>
            <ChevronRight className="w-3 h-3 opacity-50" />
            <span className="text-muted-foreground/50">
              {docSections.find(s => s.items.some(i => i.id === activeItem))?.title}
            </span>
            <ChevronRight className="w-3 h-3 opacity-50" />
            <span className="text-foreground/80 font-medium">{currentContent.title}</span>
          </div>

          {/* 타이틀 영역 */}
          <header className="mb-10">
            <h1 className="text-[2rem] sm:text-[2.25rem] font-bold text-foreground tracking-tight leading-[1.15] mb-3">
              {currentContent.title}
            </h1>
            {currentContent.subtitle && (
              <p className="text-[15px] text-muted-foreground/60 leading-relaxed max-w-2xl text-pretty">
                {currentContent.subtitle}
              </p>
            )}
            <div className="mt-8 h-px bg-white/[0.06]" />
          </header>

          {/* 콘텐츠 본문 */}
          <article>
            {currentContent.content}
          </article>

          {/* 이전/다음 네비게이션 */}
          <div className="flex items-stretch gap-4 mt-16 pt-8 border-t border-white/[0.06]">
            {currentItemIndex > 0 ? (
              <button
                onClick={() => setActiveItem(currentSectionItems[currentItemIndex - 1].id)}
                className="flex-1 group flex flex-col items-start gap-1.5 p-5 rounded-lg border border-white/[0.06] hover:border-white/[0.1] hover:bg-white/[0.02] transition-all duration-[var(--duration-fast)] cursor-pointer text-left"
              >
                <span className="text-[11px] text-muted-foreground/30 uppercase tracking-wider">이전</span>
                <span className="text-sm font-medium text-muted-foreground/60 group-hover:text-foreground transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 rotate-180 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-[var(--duration-fast)]" />
                  {currentSectionItems[currentItemIndex - 1].title}
                </span>
              </button>
            ) : (
              <div className="flex-1" />
            )}
            {currentItemIndex < currentSectionItems.length - 1 && (
              <button
                onClick={() => setActiveItem(currentSectionItems[currentItemIndex + 1].id)}
                className="flex-1 group flex flex-col items-end gap-1.5 p-5 rounded-lg border border-white/[0.06] hover:border-white/[0.1] hover:bg-white/[0.02] transition-all duration-[var(--duration-fast)] cursor-pointer text-right"
              >
                <span className="text-[11px] text-muted-foreground/30 uppercase tracking-wider">다음</span>
                <span className="text-sm font-medium text-muted-foreground/60 group-hover:text-foreground transition-colors flex items-center gap-1.5">
                  {currentSectionItems[currentItemIndex + 1].title}
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-[var(--duration-fast)]" />
                </span>
              </button>
            )}
          </div>

          <div className="h-16" />
        </div>
      </main>

      {/* ─── Table of Contents — 레퍼런스 이미지 스타일 ─── */}
      <aside className="hidden xl:block w-52 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto shrink-0">
        <div className="px-6 py-10">
          <TableOfContents
            headings={currentContent.headings || []}
            activeHeading={activeHeading}
          />
        </div>
      </aside>

      {/* 모바일 오버레이 */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
