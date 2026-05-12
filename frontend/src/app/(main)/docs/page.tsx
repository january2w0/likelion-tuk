"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ChevronRight,
  Book,
  Code,
  Database,
  Palette,
  FileText,
  Lightbulb,
  Terminal,
  Layers,
  Globe,
  Server,
  Palette as Figma,

  Users,
  Menu,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type DocSection = {
  id: string
  title: string
  icon: React.ElementType
  items: { id: string; title: string }[]
}

const docSections: DocSection[] = [
  {
    id: "getting-started",
    title: "시작하기",
    icon: Book,
    items: [
      { id: "introduction", title: "소개" },
      { id: "environment", title: "개발 환경 설정" },
      { id: "first-project", title: "첫 프로젝트 만들기" },
    ],
  },
  {
    id: "frontend",
    title: "프론트엔드",
    icon: Code,
    items: [
      { id: "html-css", title: "HTML & CSS 기초" },
      { id: "javascript", title: "JavaScript 핵심" },
      { id: "react-basics", title: "React 입문" },
      { id: "react-hooks", title: "React Hooks" },
      { id: "nextjs", title: "Next.js 시작하기" },
      { id: "tailwind", title: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    title: "백엔드",
    icon: Database,
    items: [
      { id: "nodejs", title: "Node.js 기초" },
      { id: "express", title: "Express.js" },
      { id: "database", title: "데이터베이스 설계" },
      { id: "rest-api", title: "REST API 설계" },
      { id: "authentication", title: "인증 & 보안" },
    ],
  },
  {
    id: "design",
    title: "기획/디자인",
    icon: Palette,
    items: [
      { id: "ux-basics", title: "UX 기초 이론" },
      { id: "user-research", title: "사용자 리서치" },
      { id: "figma-basics", title: "Figma 기초" },
      { id: "design-system", title: "디자인 시스템" },
      { id: "prototyping", title: "프로토타이핑" },
    ],
  },
]

const docContent: Record<string, { title: string; content: React.ReactNode }> = {
  introduction: {
    title: "소개",
    content: (
      <div className="space-y-6">
        <p className="text-lg text-muted-foreground leading-relaxed">
          멋쟁이사자처럼 한국공학대학교 학습 가이드에 오신 것을 환영합니다.
          이 문서는 부원들이 트랙별 학습을 진행하면서 참고할 수 있는 자료들을 모아놓은 곳입니다.
        </p>

        <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h4 className="font-semibold mb-1">팁</h4>
              <p className="text-sm text-muted-foreground">
                좌측 사이드바에서 원하는 트랙의 문서를 선택하여 학습을 시작하세요.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-4">트랙 소개</h2>
        
        <div className="grid gap-4">
          <div className="p-4 rounded-lg glass">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold">프론트엔드 트랙</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              사용자가 직접 보고 상호작용하는 화면을 개발합니다. HTML, CSS, JavaScript를 기초로 React와 Next.js를 학습합니다.
            </p>
          </div>

          <div className="p-4 rounded-lg glass">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary to-emerald-500 flex items-center justify-center">
                <Server className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold">백엔드 트랙</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              서비스의 핵심 로직과 데이터를 관리합니다. Node.js와 데이터베이스를 학습하고 안정적인 API를 설계합니다.
            </p>
          </div>

          <div className="p-4 rounded-lg glass">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                <Figma className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold">기획/디자인 트랙</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              서비스의 방향성을 결정하고 사용자 경험을 설계합니다. 리서치 방법론과 Figma를 활용한 UI 디자인을 학습합니다.
            </p>
          </div>
        </div>
      </div>
    ),
  },
  environment: {
    title: "개발 환경 설정",
    content: (
      <div className="space-y-6">
        <p className="text-lg text-muted-foreground leading-relaxed">
          개발을 시작하기 전에 필요한 도구들을 설치하고 환경을 설정합니다.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">필수 도구</h2>
        
        <div className="space-y-4">
          <div className="p-4 rounded-lg glass">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-primary" />
              Visual Studio Code
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              가장 많이 사용되는 코드 에디터입니다. 무료이며 다양한 확장 기능을 제공합니다.
            </p>
            <code className="block p-3 rounded-md bg-muted text-sm font-mono">
              https://code.visualstudio.com/
            </code>
          </div>

          <div className="p-4 rounded-lg glass">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Layers className="w-5 h-5 text-secondary" />
              Node.js
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              JavaScript 런타임 환경입니다. LTS 버전을 설치하세요.
            </p>
            <code className="block p-3 rounded-md bg-muted text-sm font-mono">
              https://nodejs.org/
            </code>
          </div>

          <div className="p-4 rounded-lg glass">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-400" />
              Git
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              버전 관리 시스템입니다. 코드의 변경 이력을 추적하고 협업할 때 필수입니다.
            </p>
            <code className="block p-3 rounded-md bg-muted text-sm font-mono">
              https://git-scm.com/
            </code>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 mt-6">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-400 mt-0.5" />
            <div>
              <h4 className="font-semibold mb-1">권장 VS Code 확장</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• ES7+ React/Redux/React-Native snippets</li>
                <li>• Prettier - Code formatter</li>
                <li>• ESLint</li>
                <li>• Auto Rename Tag</li>
                <li>• Korean Language Pack</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    ),
  },
}

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("getting-started")
  const [activeItem, setActiveItem] = useState("introduction")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const currentContent = docContent[activeItem] || {
    title: "문서를 선택하세요",
    content: (
      <p className="text-muted-foreground">
        좌측 사이드바에서 원하는 문서를 선택해주세요.
      </p>
    ),
  }

  const currentSectionItems = docSections.find(s => s.id === activeSection)?.items || []
  const currentItemIndex = currentSectionItems.findIndex(i => i.id === activeItem)

  return (
    <div className="min-h-screen pt-16">
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-20 left-4 z-40">
        <Button
          variant="outline"
          size="icon"
          className="glass"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed lg:sticky top-16 left-0 z-30 h-[calc(100vh-4rem)] w-72 border-r border-border/50 bg-background/95 backdrop-blur-sm overflow-y-auto transition-transform lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <nav className="p-4 space-y-2">
            {docSections.map((section) => (
              <div key={section.id} className="mb-4">
                <button
                  onClick={() => {
                    setActiveSection(section.id)
                    if (section.items.length > 0) {
                      setActiveItem(section.items[0].id)
                    }
                  }}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    activeSection === section.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  <section.icon className="w-4 h-4" />
                  {section.title}
                </button>

                {activeSection === section.id && (
                  <div className="ml-4 mt-2 space-y-1 border-l border-border/50 pl-4">
                    {section.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveItem(item.id)
                          setSidebarOpen(false)
                        }}
                        className={cn(
                          "w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors",
                          activeItem === item.id
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link href="/docs" className="hover:text-primary transition-colors">
                문서
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">{currentContent.title}</span>
            </div>

            {/* Content */}
            <article className="prose prose-invert max-w-none">
              <h1 className="text-3xl sm:text-4xl font-bold mb-8">
                {currentContent.title}
              </h1>
              {currentContent.content}
            </article>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-16 pt-8 border-t border-border/50">
              {currentItemIndex > 0 ? (
                <button
                  onClick={() => setActiveItem(currentSectionItems[currentItemIndex - 1].id)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  이전: {currentSectionItems[currentItemIndex - 1].title}
                </button>
              ) : (
                <div />
              )}
              {currentItemIndex < currentSectionItems.length - 1 && (
                <button
                  onClick={() => setActiveItem(currentSectionItems[currentItemIndex + 1].id)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  다음: {currentSectionItems[currentItemIndex + 1].title}
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </main>

        {/* Table of Contents (Desktop) */}
        <aside className="hidden xl:block w-64 sticky top-16 h-[calc(100vh-4rem)] p-4">
          <div className="text-sm">
            <h3 className="font-semibold mb-4 text-muted-foreground">목차</h3>
            <nav className="space-y-2">
              <a href="#" className="block text-primary">
                개요
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">
                트랙 소개
              </a>
            </nav>
          </div>
        </aside>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
