import { Book, Check, ChevronDown, ChevronRight, Code, Copy, ExternalLink, FolderOpen, Globe, Info, Lightbulb, Palette, Server, Terminal, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const docNav = [
  { title: "시작하기", icon: Book, items: ["소개", "개발 환경 설정", "첫 프로젝트 만들기"] },
  { title: "프론트엔드", icon: Code, items: ["HTML & CSS 기초", "React 입문", "Next.js 시작하기"] },
]

const trackCards = [
  { icon: Globe, title: "프론트엔드", desc: "사용자가 마주하는 화면을 설계합니다.", gradient: "from-primary to-track-frontend-end" },
  { icon: Server, title: "백엔드", desc: "안정적인 비즈니스 로직과 데이터를 처리합니다.", gradient: "from-secondary to-track-backend-end" },
  { icon: FolderOpen, title: "기획", desc: "서비스의 가치와 방향성을 결정합니다.", gradient: "from-track-design to-track-design-end" },
  { icon: Palette, title: "디자인", desc: "사용자 관점의 경험을 설계합니다.", gradient: "from-track-design-end to-primary" },
]

const codeLines = [
  "node --version",
  "corepack enable",
  "pnpm install",
  "pnpm dev",
]

const callouts = [
  { type: "info", icon: Info, title: "팁", body: "각 문서 하단에는 관련 링크와 추가 학습 자료가 안내되어 있습니다.", border: "border-primary/20", bg: "bg-primary/[0.045]", accent: "bg-primary", color: "text-primary" },
  { type: "tip", icon: Lightbulb, title: "학습 꿀팁", body: "좌측 사이드바에서 원하는 트랙의 세부 문서를 클릭해 보세요.", border: "border-secondary/20", bg: "bg-secondary/[0.045]", accent: "bg-secondary", color: "text-secondary" },
  { type: "warning", icon: TriangleAlert, title: "주의", body: "Node.js는 반드시 LTS 버전을 설치하세요.", border: "border-amber-500/20", bg: "bg-amber-500/[0.045]", accent: "bg-amber-400", color: "text-amber-400" },
]

export function DocsPatternSpecimen() {
  return (
    <section>
      <SectionHeader title="Docs Patterns" id="docs-patterns" index="L-09" eyebrow="candidate" />
      <div className="grid gap-6">
        <SpecimenFrame
          title="Docs Navigation Shell"
          description="문서 페이지의 sidebar, breadcrumb, article header, TOC, prev-next navigation을 하나의 shell contract로 회수합니다."
          tokens={["DocsSidebar", "TOC", "PrevNext"]}
        >
          <div className="grid overflow-hidden rounded-2xl border border-white/[0.065] bg-card/75 lg:grid-cols-[220px_minmax(0,1fr)_180px]">
            <aside className="border-b border-white/[0.06] p-4 lg:border-r lg:border-b-0">
              <div className="mb-4 px-2 text-sm font-semibold text-foreground">Docs</div>
              <div className="h-px bg-white/[0.06]" />
              <nav className="mt-3 flex flex-col gap-1">
                {docNav.map((section, sectionIndex) => {
                  const Icon = section.icon
                  const expanded = sectionIndex === 0
                  return (
                    <div key={section.title}>
                      <button type="button" className={cn("flex w-full items-center justify-between rounded-md px-2.5 py-2 text-[13px] transition-colors duration-[var(--duration-fast)]", expanded ? "bg-white/[0.045] text-foreground" : "text-muted-foreground/70 hover:bg-white/[0.025] hover:text-foreground")}>
                        <span className="flex items-center gap-2">
                          <Icon className="size-3.5 opacity-50" />
                          {section.title}
                        </span>
                        <ChevronDown className={cn("size-3 text-muted-foreground/30", expanded && "rotate-180")} />
                      </button>
                      {expanded && (
                        <div className="ml-[18px] flex flex-col gap-px border-l border-white/[0.06] py-1 pl-2.5">
                          {section.items.map((item, itemIndex) => (
                            <button key={item} type="button" className={cn("rounded px-2 py-1.5 text-left text-[13px] transition-colors duration-[var(--duration-fast)]", itemIndex === 0 ? "bg-primary/[0.055] font-medium text-foreground" : "text-muted-foreground/50 hover:text-muted-foreground")}>
                              {item}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </nav>
            </aside>
            <main className="min-w-0 p-5 sm:p-8">
              <div className="mb-8 flex items-center gap-1.5 text-[12px] text-muted-foreground/40">
                <span>Docs</span>
                <ChevronRight className="size-3 opacity-50" />
                <span>시작하기</span>
                <ChevronRight className="size-3 opacity-50" />
                <span className="font-medium text-foreground/80">소개</span>
              </div>
              <header className="mb-8">
                <h3 className="mb-3 text-3xl font-bold text-foreground">소개</h3>
                <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground/60">
                  트랙별 학습을 진행하면서 참고할 수 있는 로드맵과 리소스를 모은 학습 아카이브입니다.
                </p>
                <div className="mt-8 h-px bg-white/[0.06]" />
              </header>
              <div className="flex items-stretch gap-4 border-t border-white/[0.06] pt-8">
                <button type="button" className="ds-inset-panel flex-1 rounded-lg border border-white/[0.06] p-5 text-left transition-colors duration-[var(--duration-fast)] hover:border-primary/25">
                  <span className="text-[11px] uppercase text-muted-foreground/30">다음</span>
                  <span className="mt-1 flex items-center gap-1.5 text-sm font-medium text-muted-foreground/60">개발 환경 설정</span>
                </button>
              </div>
            </main>
            <aside className="hidden border-l border-white/[0.06] p-6 xl:block">
              <nav className="relative">
                <div className="absolute top-0 bottom-0 left-0 w-px bg-white/[0.06]" />
                {["개요", "트랙 소개", "사용 방법"].map((heading, index) => (
                  <a key={heading} href="#" className={cn("relative block py-2 pl-4 text-[13px] transition-colors duration-[var(--duration-fast)]", index === 0 ? "font-medium text-foreground" : "text-muted-foreground/40 hover:text-muted-foreground")}>
                    {index === 0 && <span className="absolute top-1 bottom-1 left-0 w-px bg-foreground" />}
                    {heading}
                  </a>
                ))}
              </nav>
            </aside>
          </div>
        </SpecimenFrame>

        <div className="grid gap-6 lg:grid-cols-2">
          <SpecimenFrame title="Code Block" description="파일명, line number, copy affordance를 포함한 문서 코드블록입니다." tokens={["DocsCodeBlock", "copy"]}>
            <div className="group overflow-hidden rounded-lg border border-white/[0.06] bg-[#10151d]">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2">
                <span className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground/60">
                  <span className="flex gap-1">
                    <span className="size-1.5 rounded-full bg-red-400/70" />
                    <span className="size-1.5 rounded-full bg-amber-400/70" />
                    <span className="size-1.5 rounded-full bg-secondary/70" />
                  </span>
                  Terminal
                </span>
                <button type="button" className="flex items-center gap-1.5 text-[11px] text-muted-foreground/50 focus-visible:ring-2 focus-visible:ring-ring/50" aria-label="터미널 명령어 복사">
                  <Copy className="size-3" />
                  복사
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7]">
                <code>
                  {codeLines.map((line, index) => (
                    <span key={line} className="flex">
                      <span className="inline-block w-8 shrink-0 pr-4 text-right text-muted-foreground/20">{index + 1}</span>
                      <span className="text-muted-foreground/70">{line}</span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </SpecimenFrame>

          <SpecimenFrame title="Callouts" description="문서 본문 안의 info, tip, warning affordance입니다." tokens={["DocsCallout"]}>
            <div className="flex flex-col gap-4">
              {callouts.map((callout) => {
                const Icon = callout.icon
                return (
                  <div key={callout.type} className={cn("relative overflow-hidden rounded-lg border py-4 pr-4 pl-5", callout.border, callout.bg)}>
                  <div className={cn("absolute top-0 bottom-0 left-0 w-[3px]", callout.accent)} />
                  <p className={cn("mb-1.5 flex items-center gap-2 text-[13px] font-semibold", callout.color)}>
                    <Icon className="size-3.5" />
                    {callout.title}
                  </p>
                  <p className="text-[13px] leading-[1.7] text-muted-foreground/70">{callout.body}</p>
                </div>
              )})}
            </div>
          </SpecimenFrame>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <SpecimenFrame title="Track Grid" description="문서 본문 안에 삽입되는 트랙 소개 카드입니다." tokens={["DocTrackGrid"]}>
            <div className="grid overflow-hidden rounded-lg border border-white/[0.06] sm:grid-cols-2">
              {trackCards.map((track) => {
                const Icon = track.icon
                return (
                  <div key={track.title} className="relative border-white/[0.06] bg-card/75 p-5 transition-colors duration-[var(--duration-fast)] hover:bg-card/90 sm:border-r odd:border-r">
                    <div className={cn("absolute top-0 right-0 left-0 h-px bg-gradient-to-r opacity-30", track.gradient)} />
                    <div className="mb-2 flex items-center gap-2.5">
                      <Icon className="size-4 text-muted-foreground/40" />
                      <h4 className="text-[13px] font-semibold text-foreground">{track.title}</h4>
                    </div>
                    <p className="text-[12px] leading-relaxed text-muted-foreground/50">{track.desc}</p>
                  </div>
                )
              })}
            </div>
          </SpecimenFrame>

          <SpecimenFrame title="Tool List" description="필수 도구/외부 링크를 보여주는 문서 리스트 패턴입니다." tokens={["ToolList", "ExternalLink"]}>
            <div className="flex flex-col overflow-hidden rounded-lg border border-white/[0.06]">
              {[
                { icon: Terminal, name: "Visual Studio Code", desc: "코드 에디터입니다." },
                { icon: Code, name: "Node.js", desc: "JavaScript 런타임입니다." },
                { icon: Check, name: "Git", desc: "버전 관리 시스템입니다." },
              ].map((tool) => {
                const Icon = tool.icon
                return (
                  <div key={tool.name} className="flex items-center gap-4 border-b border-white/[0.06] bg-card/75 px-5 py-4 last:border-b-0">
                    <Icon className="size-4 shrink-0 text-muted-foreground/40" />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[13px] font-medium text-foreground">{tool.name}</h4>
                      <p className="text-[12px] leading-relaxed text-muted-foreground/50">{tool.desc}</p>
                    </div>
                    <ExternalLink className="size-3.5 shrink-0 text-muted-foreground/30" />
                  </div>
                )
              })}
            </div>
          </SpecimenFrame>
        </div>
      </div>
    </section>
  )
}
