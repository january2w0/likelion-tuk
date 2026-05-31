"use client"

import { ArrowRight, FolderOpen, Code, Palette, Database, Check, X, Copy, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty"
import { useState, useCallback, useEffect, useRef } from "react"

/* ─── 컬러 팔레트 데이터 (NVIDIA 4계층 분류) ─── */
const brandColors = [
  { name: "Crystal Ice", token: "--chart-1", oklch: "oklch(0.88 0.07 205)", hex: "#67e8f9", role: "메쉬 1레이어 · 좌상단" },
  { name: "Bright Sky", token: "--primary", oklch: "oklch(0.78 0.23 220)", hex: "#0ea5e9", role: "Primary 포인트 · 중상단" },
  { name: "Luminous Teal", token: "--secondary", oklch: "oklch(0.78 0.23 170)", hex: "#14b8a6", role: "Secondary 포인트 · 우상단" },
  { name: "Electric Blue", token: "--chart-4", oklch: "oklch(0.56 0.32 250)", hex: "#0084ff", role: "메쉬 5레이어 · 좌하단" },
  { name: "Deep Sapphire", token: "--chart-5", oklch: "oklch(0.48 0.31 245)", hex: "#0066cc", role: "메쉬 4레이어 · 우하단" },
]

const surfaceColors = [
  { name: "Background", token: "--background", oklch: "oklch(0.08 0.008 240)", desc: "페이지 바닥 캔버스" },
  { name: "Card", token: "--card", oklch: "oklch(0.12 0.01 240)", desc: "카드 표면" },
  { name: "Muted", token: "--muted", oklch: "oklch(0.16 0.01 240)", desc: "비활성 배경" },
  { name: "Accent", token: "--accent", oklch: "oklch(0.18 0.02 240)", desc: "강조 배경" },
  { name: "Border", token: "--border", oklch: "oklch(0.20 0.01 240)", desc: "헤어라인 테두리" },
  { name: "Input", token: "--input", oklch: "oklch(0.16 0.01 240)", desc: "입력 필드 배경" },
]

const textColors = [
  { name: "Foreground", token: "--foreground", oklch: "oklch(0.95 0.005 240)", className: "text-foreground", sample: "기본 텍스트 · 헤드라인, 본문" },
  { name: "Muted FG", token: "--muted-foreground", oklch: "oklch(0.65 0.02 240)", className: "text-muted-foreground", sample: "보조 텍스트 · 캡션, 메타데이터" },
  { name: "Primary", token: "--primary", oklch: "oklch(0.78 0.23 220)", className: "text-primary", sample: "브라이트 스카이 블루 포인트" },
  { name: "Secondary", token: "--secondary", oklch: "oklch(0.78 0.23 170)", className: "text-secondary", sample: "루미너스 아쿠아 민트 포인트" },
]

const semanticColors = [
  { name: "Destructive", token: "--destructive", oklch: "oklch(0.577 0.245 27.3)", desc: "에러 · 삭제 · 위험 동작", className: "bg-destructive" },
  { name: "Ring", token: "--ring", oklch: "oklch(0.78 0.23 220)", desc: "포커스 링 · 접근성 표시", className: "bg-ring" },
]

const trackColors = [
  { name: "기획/디자인", gradient: "from-track-design to-track-design-end", tokens: "--track-design → --track-design-end" },
  { name: "프론트엔드", gradient: "from-primary to-track-frontend-end", tokens: "--primary → --track-frontend-end" },
  { name: "백엔드", gradient: "from-secondary to-track-backend-end", tokens: "--secondary → --track-backend-end" },
]

/* ─── 타이포그래피 스펙 데이터 ─── */
const typographySpecs = [
  { token: "hero-display", size: "72px (text-7xl)", weight: "700", lineHeight: "1.0", letterSpacing: "-2px", use: "히어로 헤드라인" },
  { token: "section-title", size: "36px (text-4xl)", weight: "700", lineHeight: "1.1", letterSpacing: "-1px", use: "섹션 제목" },
  { token: "title-lg", size: "20px (text-xl)", weight: "700", lineHeight: "1.3", letterSpacing: "-0.5px", use: "카드 제목, 서브섹션" },
  { token: "title-md", size: "18px (text-lg)", weight: "600", lineHeight: "1.4", letterSpacing: "0", use: "팀원 이름, 라벨" },
  { token: "body-md", size: "14px (text-sm)", weight: "400", lineHeight: "1.67", letterSpacing: "0", use: "본문, 설명, 기본 텍스트" },
  { token: "caption", size: "12px (text-xs)", weight: "500", lineHeight: "1.33", letterSpacing: "0", use: "캡션, 메타데이터, 기수" },
  { token: "mono", size: "14px (text-sm)", weight: "400", lineHeight: "1.5", letterSpacing: "0", use: "코드, 토큰명, 기술 라벨" },
]

/* ─── 엘리베이션 스펙 ─── */
const elevationLevels = [
  { level: 0, name: "Flat", className: "elevation-0", desc: "섀도우 없음", use: "풀블리드 히어로, 배경 밴드" },
  { level: 1, name: "Hairline", className: "elevation-1", desc: "inset 1px + 2px drop", use: "기본 카드, 테이블 셀" },
  { level: 2, name: "Subtle", className: "elevation-2", desc: "inset 1px + 4px + 8px", use: "피처 카드, 마케팅 카드" },
  { level: 3, name: "Float", className: "elevation-3", desc: "inset 1px + 16px drop", use: "프라이싱 카드, 콜아웃" },
  { level: 4, name: "Modal", className: "elevation-4", desc: "inset 1px + 16px + 32px", use: "모달, 다이얼로그, 드롭다운" },
]

/* ─── 보더 레디우스 스펙 ─── */
const radiusSpecs = [
  { token: "radius-sm", value: "calc(0.75rem - 4px)", display: "8px", use: "뱃지, 소형 버튼" },
  { token: "radius-md", value: "calc(0.75rem - 2px)", display: "10px", use: "입력 필드, 기본 인터랙티브" },
  { token: "radius-lg", value: "0.75rem", display: "12px", use: "버튼, 카드 내부 요소" },
  { token: "radius-xl", value: "calc(0.75rem + 4px)", display: "16px", use: "카드, 패널" },
  { token: "pill", value: "100px", display: "100px", use: "마케팅 CTA 필 버튼 (Vercel)" },
  { token: "full", value: "9999px", display: "9999px", use: "아바타, 원형 아이콘 버튼" },
]

/* ─── 반응형 브레이크포인트 ─── */
const breakpoints = [
  { name: "mobile", width: "< 640px", changes: "1열 레이아웃, 네비게이션 햄버거, 히어로 text-3xl" },
  { name: "tablet", width: "640–1023px", changes: "2열 그리드, 네비 수평 유지, 카드 2-up" },
  { name: "desktop", width: "1024–1279px", changes: "3열 그리드, 풀 네비, max-w-5xl 컨테이너" },
  { name: "wide", width: "≥ 1280px", changes: "컨텐츠 max-width 고정, 외곽 여백 확장" },
]

/* ─── 섹션 헤더 컴포넌트 (NVIDIA 스타일: 넘버링 아이브로우 + 헤어라인) ─── */
function SectionHeader({ title, id, index }: { title: string; id: string; index?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div id={id} ref={ref} className="mb-10 scroll-reveal">
      {index && (
        <div className="flex items-center gap-3 mb-3">
          <span className="eyebrow">{index}</span>
          <div className="h-px flex-1 bg-border/30" />
        </div>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-balance">{title}</h2>
      <div className="section-accent-bar" aria-hidden="true" />
    </div>
  )
}

/* ─── 복사 가능 코드 태그 ─── */
function TokenCode({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(children)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }, [children])

  return (
    <button
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1 font-mono text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded hover:bg-muted transition-colors cursor-pointer group",
        copied && "animate-copy-success"
      )}
      title="클릭하여 복사"
    >
      {children}
      {copied ? (
        <Check className="size-3 text-secondary" />
      ) : (
        <Copy className="size-3 opacity-0 group-hover:opacity-50 transition-opacity" />
      )}
    </button>
  )
}

/* ─── 스페이싱 스펙 데이터 ─── */
const spacingTokens = [
  { token: "xxs", value: "2px", use: "인라인 micro-gap, 아이콘 오프셋" },
  { token: "xs", value: "4px", use: "스워치 내부 패딩, 토글 인셋" },
  { token: "sm", value: "8px", use: "뱃지 패딩, 인라인 gap, 카드 내부 micro" },
  { token: "md", value: "12px", use: "입력 필드 패딩, 버튼 내부 gap" },
  { token: "lg", value: "16px", use: "카드 패딩 (compact), 네비 아이템 gap" },
  { token: "xl", value: "24px", use: "카드 패딩 (default), 그리드 거터" },
  { token: "xxl", value: "32px", use: "카드 패딩 (spacious), 섹션 내부 gap" },
  { token: "section", value: "64px", use: "섹션 간 수직 리듬 (mb-16)" },
]

/* ─── 네비게이션 앵커 ─── */
const navSections = [
  { id: "colors", label: "Colors" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing" },
  { id: "elevation", label: "Elevation" },
  { id: "shapes", label: "Shapes" },
  { id: "motion", label: "Motion" },
  { id: "buttons", label: "Buttons" },
  { id: "inputs", label: "Inputs" },
  { id: "tabs", label: "Tabs" },
  { id: "badges", label: "Badges" },
  { id: "cards", label: "Cards" },
  { id: "navigation", label: "Navigation" },
  { id: "utilities", label: "Utilities" },
  { id: "avatar", label: "Avatar" },
  { id: "empty", label: "Empty" },
  { id: "composite", label: "Patterns" },
  { id: "links", label: "Links" },
  { id: "guidelines", label: "Do's / Don'ts" },
  { id: "responsive", label: "Responsive" },
]

/* ─── 메인 페이지 ─── */
export default function DesignSystemPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#08090d] relative">
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        
        {/* ════════════════════════════════════════ */}
        {/* 히어로 헤더 */}
        {/* ════════════════════════════════════════ */}
        <header className="mb-8 animate-reveal relative">
          {/* 히어로 앵비언트 글로우 */}
          <div className="absolute -top-16 -left-32 w-96 h-96 bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="relative z-10">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight text-white text-balance">
              디자인 <span className="gradient-text">시스템</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl leading-relaxed text-pretty">
              LIKELION TUK 프로젝트의 시각적 아이덴티티를 확립하기 위한 프리미엄 디자인 토큰과 공통 컴포넌트 카탈로그. 
              5색 블루톤 메쉬 그라데이션, 글래스모피즘, Vercel pill 버튼을 기반으로 구축된 엔지니어링 그레이드 시스템입니다.
            </p>
          </div>
        </header>

        {/* 네비게이션 앵커 바 */}
        <nav className="flex flex-wrap gap-1.5 mb-12 pb-6 section-hairline">
          {navSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="btn-pill-sm btn-pill-secondary text-xs inline-flex items-center justify-center gap-1 font-medium hover:text-primary active:scale-[var(--scale-press)]"
            >
              {s.label}
            </a>
          ))}
        </nav>

        {/* ════════════════════════════════════════ */}
        {/* 프리미엄 메쉬 히어로 배너 — 특수 컴포넌트: mesh gradient 적용 */}
        {/* ════════════════════════════════════════ */}
        <div className="mb-16 p-8 sm:p-12 rounded-3xl bg-premium-mesh relative overflow-hidden shadow-2xl border border-white/20 group animate-reveal shimmer-decorator" style={{ animationDelay: '0.1s' }}>
          <div className="absolute inset-0 bg-noise-overlay pointer-events-none opacity-[0.08]" aria-hidden="true" />
          
          <div className="relative z-10 flex flex-col justify-between h-full">
            <div>
              <span className="eyebrow block mb-4 text-sky-800!">
                feature-mesh-band
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-4 text-balance">
                Your frontend, delivered.
              </h2>
              <p className="text-slate-700 text-sm sm:text-base max-w-xl leading-relaxed text-pretty">
                Mesh gradient atmospheric backdrop at section scale. LIKELION TUK 프로젝트의 프리미엄 가치를 담아낸 브랜드 비주얼 메쉬 밴드입니다.
              </p>
            </div>
            
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="btn-pill-primary bg-slate-950! hover:bg-slate-800! border border-slate-800 shadow-md">
                가이드라인 읽기
              </button>
              <button className="btn-pill-secondary bg-white/30! hover:bg-white/50! text-slate-900! border-slate-300/80! backdrop-blur-md">
                에셋 다운로드
              </button>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 01 — 색상 토큰 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Colors" id="colors" index="01" />

        {/* Brand Palette — 5색 메쉬 그라데이션 */}
        <h3 className="text-lg font-semibold mb-2">Brand Palette</h3>
        <p className="text-sm text-muted-foreground mb-5">5색 블루톤 메쉬 그라데이션의 구성 색상. 이 팔레트가 프로젝트의 시각적 코어입니다.</p>
        
        <div className="rounded-2xl overflow-hidden elevation-2 mb-10 bg-card/50 backdrop-blur-md border border-white/5">
          {/* 5색 연속 스워치 밴드 */}
          <div className="flex h-28">
            {brandColors.map((c) => (
              <div
                key={c.name}
                className="flex-1 relative group/swatch cursor-pointer transition-[flex,transform] duration-[var(--duration-normal)] ease-[var(--ease-spring)] hover:flex-[1.5]"
                style={{ backgroundColor: c.hex }}
              >
                <div className="absolute inset-0 flex items-end p-3">
                  <div className="swatch-info-enter">
                    <span className="text-[10px] font-mono font-bold text-white drop-shadow-lg block">{c.hex}</span>
                    <span className="text-[9px] font-mono text-white/70 drop-shadow-md">{c.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* 스펙 테이블 */}
          <div className="bg-card/60 backdrop-blur-md">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Token</th>
                  <th>OKLCH</th>
                  <th className="hidden sm:table-cell">Role</th>
                </tr>
              </thead>
              <tbody>
                {brandColors.map((c) => (
                  <tr key={c.name}>
                    <td className="font-semibold text-white flex items-center gap-2">
                      <div className="size-4 rounded-full shrink-0" style={{ backgroundColor: c.hex }} />
                      {c.name}
                    </td>
                    <td><TokenCode>{c.token}</TokenCode></td>
                    <td className="font-mono text-xs text-muted-foreground">{c.oklch}</td>
                    <td className="hidden sm:table-cell text-muted-foreground">{c.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Surface Palette */}
        <h3 className="text-lg font-semibold mb-2">Surface Palette</h3>
        <p className="text-sm text-muted-foreground mb-5">다크 캔버스 위에서 깊이를 만들어내는 4단계 표면 계층.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {surfaceColors.map((c) => (
            <div key={c.name} className="flex flex-col gap-2">
              <div
                className="h-16 rounded-xl border border-white/5 elevation-1"
                style={{ backgroundColor: c.oklch }}
              />
              <span className="text-sm font-medium">{c.name}</span>
              <TokenCode>{c.token}</TokenCode>
              <span className="text-xs text-muted-foreground">{c.desc}</span>
            </div>
          ))}
        </div>

        {/* Text Colors */}
        <h3 className="text-lg font-semibold mb-2">Text Colors</h3>
        <p className="text-sm text-muted-foreground mb-5">계층적 텍스트 시스템. 가중치(weight)와 단색 색상으로 위계를 구분합니다. 텍스트에 그라데이션을 적용하지 않습니다.</p>
        <div className="flex flex-col gap-0 mb-10 rounded-2xl overflow-hidden elevation-1 bg-card/40 backdrop-blur-md">
          {textColors.map((c, i) => (
            <div key={c.name} className={cn(
              "flex items-center justify-between px-6 py-4",
              i < textColors.length - 1 && "border-b border-border/20"
            )}>
              <div className="flex items-center gap-4">
                <span className={cn("text-base font-medium", c.className)}>{c.sample}</span>
              </div>
              <div className="flex items-center gap-3">
                <TokenCode>{c.token}</TokenCode>
                <span className="font-mono text-xs text-muted-foreground hidden sm:inline">{c.oklch}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Semantic Colors */}
        <h3 className="text-lg font-semibold mb-2">Semantic Colors</h3>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {semanticColors.map((c) => (
            <div key={c.name} className="flex items-center gap-4 p-4 rounded-xl bg-card/30 border border-white/5">
              <div className={cn("size-10 rounded-lg shrink-0", c.className)} />
              <div>
                <span className="text-sm font-semibold">{c.name}</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <TokenCode>{c.token}</TokenCode>
                  <span className="text-xs text-muted-foreground">{c.desc}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Track Gradients — 특수: 트랙 아이덴티티용 그라데이션 */}
        <h3 className="text-lg font-semibold mb-2">Track Gradients</h3>
        <p className="text-sm text-muted-foreground mb-5">트랙별 아이덴티티 그라데이션. 카드 상단 포인트 라인 등 장식 요소에만 적용됩니다.</p>
        <div className="grid sm:grid-cols-3 gap-4 mb-16">
          {trackColors.map((t) => (
            <div key={t.name} className="flex flex-col gap-2">
              <div className={cn("h-14 rounded-xl bg-gradient-to-r", t.gradient)} />
              <span className="text-sm font-semibold">{t.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{t.tokens}</span>
            </div>
          ))}
        </div>

        {/* ═══ 디자인 철학 인터루드 — 에디토리얼 호흡 ═══ */}
        <div className="mb-16 py-16 flex flex-col items-center text-center relative animate-blur-in">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
            <div className="w-64 h-64 bg-primary/[0.03] rounded-full blur-3xl animate-subtle-float" />
          </div>
          <p className="relative z-10 text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3 text-balance">
            체계적 <span className="text-muted-foreground">·</span> 개성적 <span className="text-muted-foreground">·</span> 절제된
          </p>
          <p className="relative z-10 text-sm text-muted-foreground max-w-md leading-relaxed text-pretty">
            모든 토큰과 컴포넌트는 이 세 가지 원칙 위에 설계됩니다. 브랜드 커러는 메쉬 그라데이션으로 개성을, 시스템 컴포넌트는 단색으로 절제를 담습니다.
          </p>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 02 — 타이포그래피 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Typography" id="typography" index="02" />
        
        {/* 폰트 패밀리 */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <span className="eyebrow block mb-2">Sans-serif</span>
            <p className="text-xl font-semibold tracking-tight mb-1">Pretendard</p>
            <p className="text-sm text-muted-foreground">Weights 400 / 500 / 600 / 700. 모든 디스플레이, 본문, 버튼, 라벨에 사용.</p>
          </div>
          <div className="p-5 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <span className="eyebrow block mb-2">Monospace</span>
            <p className="text-xl font-mono mb-1">Geist Mono</p>
            <p className="text-sm text-muted-foreground">Weight 400. 코드 블록, 토큰명, 기술 캡션 전용.</p>
          </div>
        </div>

        {/* 타이포 스펙 테이블 */}
        <div className="rounded-2xl overflow-hidden elevation-2 mb-8 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Size</th>
                <th>Weight</th>
                <th className="hidden sm:table-cell">Line-H</th>
                <th className="hidden md:table-cell">Tracking</th>
                <th>Use</th>
              </tr>
            </thead>
            <tbody>
              {typographySpecs.map((t) => (
                <tr key={t.token}>
                  <td><TokenCode>{t.token}</TokenCode></td>
                  <td className="font-mono text-xs">{t.size}</td>
                  <td className="font-mono text-xs">{t.weight}</td>
                  <td className="font-mono text-xs hidden sm:table-cell">{t.lineHeight}</td>
                  <td className="font-mono text-xs hidden md:table-cell">{t.letterSpacing}</td>
                  <td className="text-muted-foreground">{t.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 타이포 라이브 프리뷰 — 캐스케이드 워터폴 레이아웃 */}
        <div className="mb-16 rounded-2xl overflow-hidden elevation-1 bg-card/40 backdrop-blur-md">
          {/* 히어로 디스플레이 — 풀 너비 */}
          <div className="px-8 sm:px-12 py-10 sm:py-14 border-b border-border/20 relative overflow-hidden">
            <div className="absolute top-4 right-8 sm:right-12">
              <span className="eyebrow">hero-display</span>
            </div>
            <p className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-[0.9] text-balance">
              함께<br className="sm:hidden" /> 도전하는
            </p>
          </div>

          {/* 섹션 타이틀 + 본문 2단 구성 */}
          <div className="grid sm:grid-cols-[1fr_auto] border-b border-border/20">
            <div className="px-8 sm:px-12 py-6">
              <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight">학습 트랙</p>
            </div>
            <div className="px-8 sm:px-12 py-6 flex items-end">
              <span className="eyebrow">section-title</span>
            </div>
          </div>

          {/* 중간 스케일 3단 */}
          <div className="grid sm:grid-cols-3 divide-x divide-border/20 border-b border-border/20">
            <div className="px-8 sm:px-12 py-5">
              <span className="eyebrow block mb-2">title-lg</span>
              <p className="text-xl font-bold">프로젝트 이름</p>
            </div>
            <div className="px-8 sm:px-12 py-5">
              <span className="eyebrow block mb-2">title-md</span>
              <p className="text-lg font-semibold">팀원 이름</p>
            </div>
            <div className="px-8 sm:px-12 py-5">
              <span className="eyebrow block mb-2">caption</span>
              <p className="text-xs font-medium text-muted-foreground">12기 · 프론트엔드 리드</p>
            </div>
          </div>

          {/* 본문 + 모노 */}
          <div className="grid sm:grid-cols-2 divide-x divide-border/20">
            <div className="px-8 sm:px-12 py-5">
              <span className="eyebrow block mb-2">body-md</span>
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                멋쟁이사자처럼은 국내 최대 규모의 IT 창업 동아리입니다. 비전공자도 개발을 배워 자신만의 서비스를 만들 수 있도록 돕습니다.
              </p>
            </div>
            <div className="px-8 sm:px-12 py-5">
              <span className="eyebrow block mb-2">font-mono</span>
              <p className="font-mono text-sm text-muted-foreground">const greeting = &quot;안녕하세요&quot;;</p>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 03 — 스페이싱 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Spacing System" id="spacing" index="03" />

        <p className="text-sm text-muted-foreground mb-6">
          8px 기반 스페이싱 시스템. 모든 여백과 패딩은 이 스케일 위에서 결정됩니다. 섹션 간 수직 리듬은 64px (mb-16)을 기본으로 합니다.
        </p>

        <div className="rounded-2xl overflow-hidden elevation-2 mb-8 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Value</th>
                <th>Preview</th>
                <th className="hidden sm:table-cell">Use</th>
              </tr>
            </thead>
            <tbody>
              {spacingTokens.map((s) => (
                <tr key={s.token}>
                  <td><TokenCode>{`spacing.${s.token}`}</TokenCode></td>
                  <td className="font-mono text-xs">{s.value}</td>
                  <td>
                    <div className="h-4 bg-primary/30 rounded-sm" style={{ width: s.value }} />
                  </td>
                  <td className="hidden sm:table-cell text-muted-foreground">{s.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 스페이싱 비주얼 리듬 */}
        <div className="flex items-end gap-2 mb-16">
          {spacingTokens.map((s) => (
            <div key={s.token} className="flex flex-col items-center gap-1">
              <div
                className="bg-primary/20 border border-primary/30 rounded-sm"
                style={{ width: "32px", height: s.value }}
              />
              <span className="text-[10px] font-mono text-muted-foreground">{s.value}</span>
            </div>
          ))}
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 04 — 엘리베이션 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Elevation & Depth" id="elevation" index="04" />

        <p className="text-sm text-muted-foreground mb-6">
          Vercel 스타일 stacked shadow 시스템. 다중 오프셋을 레이어링하여 자연광을 모사합니다. 단일 heavy drop-shadow 대신 inset hairline ring + 멀티레이어 soft drop을 조합합니다.
        </p>

        <div className="rounded-2xl overflow-hidden elevation-2 mb-8 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Level</th>
                <th>Name</th>
                <th>Treatment</th>
                <th className="hidden sm:table-cell">Use</th>
              </tr>
            </thead>
            <tbody>
              {elevationLevels.map((e) => (
                <tr key={e.level}>
                  <td className="font-mono font-bold text-white">{e.level}</td>
                  <td className="font-semibold">{e.name}</td>
                  <td className="font-mono text-xs text-muted-foreground">{e.desc}</td>
                  <td className="hidden sm:table-cell text-muted-foreground">{e.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 엘리베이션 데모 — 겹치는 카드 스택 (z-depth를 시각적으로 표현) */}
        <div className="relative mb-16" style={{ height: '260px' }}>
          {elevationLevels.map((e, i) => (
            <div
              key={e.level}
              className={cn(
                "absolute rounded-2xl bg-card/50 backdrop-blur-md p-5 flex flex-col justify-between card-interactive hover:shadow-[0_0_32px_oklch(0.78_0.16_220/0.15)] cursor-pointer",
                e.className
              )}
              style={{
                width: `${100 - i * 8}%`,
                height: '120px',
                top: `${i * 32}px`,
                left: `${i * 4}%`,
                zIndex: elevationLevels.length - i,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-mono">L{e.level}</span>
                <span className="eyebrow">{e.name}</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">{e.desc}</span>
            </div>
          ))}
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 04 — 셰이프 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Shapes" id="shapes" index="05" />

        <p className="text-sm text-muted-foreground mb-6">
          보더 레디우스 스케일. 마케팅 CTA에는 Vercel 스타일 pill (100px), 앱 UI에는 시스템 레디우스 (8–16px)를 사용합니다.
        </p>

        <div className="rounded-2xl overflow-hidden elevation-2 mb-8 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Value</th>
                <th>Preview</th>
                <th className="hidden sm:table-cell">Use</th>
              </tr>
            </thead>
            <tbody>
              {radiusSpecs.map((r) => (
                <tr key={r.token}>
                  <td><TokenCode>{r.token}</TokenCode></td>
                  <td className="font-mono text-xs">{r.display}</td>
                  <td>
                    <div
                      className="size-10 bg-primary/20 border border-primary/40"
                      style={{ borderRadius: r.display === "9999px" ? "9999px" : r.display }}
                    />
                  </td>
                  <td className="hidden sm:table-cell text-muted-foreground">{r.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-4 mb-16">
          {radiusSpecs.map((r) => (
            <div key={r.token} className="flex flex-col items-center gap-2">
              <div
                className="size-16 bg-primary/15 border border-white/10 flex items-center justify-center"
                style={{ borderRadius: r.display === "9999px" ? "9999px" : r.display }}
              >
                <span className="text-xs font-mono text-white/70">{r.display}</span>
              </div>
              <span className="text-xs text-muted-foreground">{r.token.replace("radius-", "")}</span>
            </div>
          ))}
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 05-B — Motion 토큰 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Motion" id="motion" index="05-B" />

        <p className="text-sm text-muted-foreground mb-6">
          모든 인터랙션은 동일한 물리 모델(Duration × Easing) 위에서 동작합니다. 하드코딩 금지 — CSS 변수 토큰만 사용.
        </p>

        {/* Duration 토큰 */}
        <h3 className="text-lg font-semibold mb-2">Duration</h3>
        <p className="text-sm text-muted-foreground mb-5">의미 기반 타이밍. 요소 크기와 복잡도에 비례하여 선택합니다.</p>
        <div className="rounded-2xl overflow-hidden elevation-2 mb-8 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Value</th>
                <th>Use</th>
              </tr>
            </thead>
            <tbody>
              {[
                { token: "--duration-instant", value: "100ms", use: "버튼 press scale, 즉각 반응" },
                { token: "--duration-fast", value: "150ms", use: "호버 배경/보더, 토글, 색상 전환" },
                { token: "--duration-normal", value: "250ms", use: "shadow 전환, 테이블 accent bar" },
                { token: "--duration-slow", value: "400ms", use: "scale-in, blur-in 등장" },
                { token: "--duration-enter", value: "500ms", use: "페이지 reveal, 히어로 등장" },
                { token: "--duration-exit", value: "200ms", use: "퇴장 — 등장보다 빨라야 자연스러움" },
              ].map((d) => (
                <tr key={d.token}>
                  <td><TokenCode>{d.token}</TokenCode></td>
                  <td className="font-mono text-xs">{d.value}</td>
                  <td className="text-muted-foreground">{d.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Easing 토큰 */}
        <h3 className="text-lg font-semibold mb-2">Easing</h3>
        <p className="text-sm text-muted-foreground mb-5">목적별 곡선. 등장은 spring/decel, 퇴장은 accel, 범용은 default.</p>
        <div className="rounded-2xl overflow-hidden elevation-2 mb-8 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Curve</th>
                <th>Use</th>
              </tr>
            </thead>
            <tbody>
              {[
                { token: "--ease-default", curve: "cubic-bezier(0.25, 0.1, 0.25, 1)", use: "범용 전환" },
                { token: "--ease-spring", curve: "cubic-bezier(0.16, 1, 0.3, 1)", use: "등장, 강조, reveal-up" },
                { token: "--ease-decel", curve: "cubic-bezier(0, 0, 0.2, 1)", use: "순수 감속 — 진입" },
                { token: "--ease-accel", curve: "cubic-bezier(0.4, 0, 1, 1)", use: "가속 — 퇴장" },
                { token: "--ease-emphasized", curve: "cubic-bezier(0.2, 0, 0, 1)", use: "히어로 모션, 강조형 감속" },
              ].map((e) => (
                <tr key={e.token}>
                  <td><TokenCode>{e.token}</TokenCode></td>
                  <td className="font-mono text-xs text-muted-foreground">{e.curve}</td>
                  <td className="text-muted-foreground">{e.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Scale / Transform 토큰 */}
        <h3 className="text-lg font-semibold mb-2">Scale &amp; Transform</h3>
        <div className="rounded-2xl overflow-hidden elevation-2 mb-8 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Value</th>
                <th>Use</th>
              </tr>
            </thead>
            <tbody>
              {[
                { token: "--scale-press", value: "0.97", use: "버튼 active 누름 피드백" },
                { token: "--scale-hover-lift", value: "1.02", use: "아이콘 버튼 호버 확대" },
                { token: "--translate-hover-lift", value: "-2px", use: "카드 호버 Y축 리프트" },
                { token: "--translate-reveal", value: "20px", use: "등장 애니메이션 시작 오프셋" },
              ].map((s) => (
                <tr key={s.token}>
                  <td><TokenCode>{s.token}</TokenCode></td>
                  <td className="font-mono text-xs">{s.value}</td>
                  <td className="text-muted-foreground">{s.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 인터랙션 데모 */}
        <h3 className="text-lg font-semibold mb-2">Interactive Demo</h3>
        <p className="text-sm text-muted-foreground mb-5">각 인터랙션 클래스를 호버/클릭해 보세요. 모든 모션은 위 토큰으로 제어됩니다.</p>
        <div className="grid sm:grid-cols-3 gap-4 mb-16">
          <div className="p-5 rounded-2xl bg-card/30 border border-white/5 card-interactive glass-interactive elevation-1">
            <TokenCode>.card-interactive</TokenCode>
            <p className="text-xs text-muted-foreground mt-2">호버 시 translateY(-2px) 리프트</p>
          </div>
          <div className="p-5 rounded-2xl bg-card/30 border border-white/5 shimmer-decorator elevation-1">
            <TokenCode>.shimmer-decorator</TokenCode>
            <p className="text-xs text-muted-foreground mt-2">::after 빛 슬라이드 루프</p>
          </div>
          <div className="p-5 rounded-2xl bg-card/30 border border-white/5 glass-interactive elevation-1">
            <TokenCode>.glass-interactive</TokenCode>
            <p className="text-xs text-muted-foreground mt-2">호버 시 보더 밝기 상승</p>
          </div>
        </div>
        {/* 05 — 버튼 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Buttons" id="buttons" index="06" />

        {/* Pill CTA — 단색 기본 원칙 (Vercel Style) */}
        <div className="flex flex-col gap-3 mb-8">
          <h3 className="text-lg font-semibold">Pill CTA (Vercel Style)</h3>
          <p className="text-sm text-muted-foreground mb-2">
            마케팅 스케일 CTA. 100px pill radius, weight 500, 단색 배경. 기본 버튼은 항상 단색을 원칙으로 합니다.
          </p>
          <div className="flex flex-wrap items-center gap-4 p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <button className="btn-pill-primary">
              시작하기
              <ArrowRight className="size-4" />
            </button>
            <button className="btn-pill-secondary">
              더 알아보기
            </button>
            <button className="btn-pill-primary btn-pill-sm">Small Pill</button>
            <button className="btn-pill-secondary btn-pill-sm">Small Outline</button>
          </div>
        </div>

        {/* Mesh Gradient CTA — 특수 컴포넌트: mesh gradient 적용 */}
        <div className="flex flex-col gap-3 mb-8">
          <h3 className="text-lg font-semibold">Mesh CTA (Special)</h3>
          <p className="text-sm text-muted-foreground mb-2">
            특수 전환 액션 전용. 메쉬 그라데이션 효과를 적용한 프리미엄 CTA. 지원하기 · 모집 등 최상위 전환에만 사용합니다.
          </p>
          <div className="flex flex-wrap items-center gap-4 p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <Button size="lg" className="bg-premium-mesh text-slate-900 font-semibold rounded-xl border border-white/30 hover:opacity-90 relative overflow-hidden">
              지원하기
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button size="default" className="bg-premium-mesh text-slate-900 font-semibold rounded-xl border border-white/30 hover:opacity-90 relative overflow-hidden">
              모집 알림
            </Button>
          </div>
        </div>

        {/* System Variants — 단색 원칙 */}
        <div className="flex flex-col gap-3 mb-8">
          <h3 className="text-lg font-semibold">System Variants</h3>
          <p className="text-sm text-muted-foreground mb-2">
            앱 내부 인터랙션용 시스템 버튼. 모두 단색 배경. radius-lg (12px), shadcn/ui 기본 variant.
          </p>
          <div className="flex flex-wrap items-center gap-4 p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline" className="glass border-border/50">Outline Glass</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
        </div>

        {/* With Icons — 필요한 곳에만 */}
        <div className="flex flex-col gap-3 mb-16">
          <h3 className="text-lg font-semibold">With Icons</h3>
          <p className="text-sm text-muted-foreground mb-2">
            아이콘은 의미 전달에 필요한 경우에만 사용합니다. 방향 표시(화살표), 상태 표시 등 기능적 목적에 한정.
          </p>
          <div className="flex flex-wrap items-center gap-4 p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <Button variant="ghost" className="group">
              전체 보기
              <ArrowRight data-icon="inline-end" className="group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="icon" variant="outline" className="glass" aria-label="코드 보기">
              <Code data-icon="inline-start" />
            </Button>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 07 — Inputs & Forms */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Inputs & Forms" id="inputs" index="07" />

        <p className="text-sm text-muted-foreground mb-6">
          텍스트 입력, 검색 필드. 포커스 시 Primary 색상 ring으로 피드백. 높이 44px으로 WCAG AA 터치 타겟 충족.
        </p>

        <div className="flex flex-col gap-3 mb-8">
          <h3 className="text-lg font-semibold">Text Input</h3>
          <div className="grid sm:grid-cols-2 gap-4 p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <div className="flex flex-col gap-2">
              <label htmlFor="ds-input-default" className="text-sm font-medium">Default</label>
              <Input id="ds-input-default" placeholder="이름을 입력하세요…" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="ds-input-disabled" className="text-sm font-medium">Disabled</label>
              <Input id="ds-input-disabled" placeholder="비활성화 상태" disabled />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 mb-8">
          <h3 className="text-lg font-semibold">Search Input</h3>
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden="true" />
              <Input className="pl-9" placeholder="검색어를 입력하세요…" />
            </div>
          </div>
        </div>

        {/* Input 스펙 테이블 */}
        <div className="rounded-2xl overflow-hidden elevation-2 mb-16 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="font-semibold text-white">Height</td><td className="font-mono text-xs">44px (h-11)</td></tr>
              <tr><td className="font-semibold text-white">Padding</td><td className="font-mono text-xs">12px 16px</td></tr>
              <tr><td className="font-semibold text-white">Border</td><td className="font-mono text-xs">1px solid var(--input)</td></tr>
              <tr><td className="font-semibold text-white">Focus Ring</td><td className="font-mono text-xs">3px var(--ring) / Primary</td></tr>
              <tr><td className="font-semibold text-white">Radius</td><td className="font-mono text-xs">radius-md (10px)</td></tr>
              <tr><td className="font-semibold text-white">Font</td><td className="font-mono text-xs">body-md (14px / 400)</td></tr>
            </tbody>
          </table>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 08 — Tabs & Chips */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Tabs & Chips" id="tabs" index="08" />

        <p className="text-sm text-muted-foreground mb-6">
          세그먼트 컨트롤 및 필터 UI. 활성 탭은 단색 배경 반전, 비활성은 투명. pill-tab에 해당.
        </p>

        <div className="flex flex-col gap-3 mb-8">
          <h3 className="text-lg font-semibold">Segmented Tabs</h3>
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">전체</TabsTrigger>
                <TabsTrigger value="frontend">프론트엔드</TabsTrigger>
                <TabsTrigger value="backend">백엔드</TabsTrigger>
                <TabsTrigger value="design">기획/디자인</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <div className="flex flex-col gap-3 mb-8">
          <h3 className="text-lg font-semibold">Pill Filter (단색)</h3>
          <p className="text-sm text-muted-foreground mb-2">
            활성 필터는 단색 Primary 배경. 비활성은 투명 + hairline 보더.
          </p>
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
            <div className="flex flex-wrap gap-2">
              <button className="btn-pill-primary btn-pill-sm">전체</button>
              <button className="btn-pill-secondary btn-pill-sm">12기</button>
              <button className="btn-pill-secondary btn-pill-sm">11기</button>
              <button className="btn-pill-secondary btn-pill-sm">10기</button>
            </div>
          </div>
        </div>

        {/* Tabs 스펙 테이블 */}
        <div className="rounded-2xl overflow-hidden elevation-2 mb-16 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>State</th>
                <th>Background</th>
                <th>Text</th>
                <th className="hidden sm:table-cell">Radius</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-white">Active</td>
                <td className="font-mono text-xs">var(--primary) 단색</td>
                <td className="font-mono text-xs">var(--primary-foreground)</td>
                <td className="hidden sm:table-cell font-mono text-xs">radius-md</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Inactive</td>
                <td className="font-mono text-xs">transparent</td>
                <td className="font-mono text-xs">var(--muted-foreground)</td>
                <td className="hidden sm:table-cell font-mono text-xs">radius-md</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Pill Active</td>
                <td className="font-mono text-xs">var(--primary) 단색</td>
                <td className="font-mono text-xs">#ffffff</td>
                <td className="hidden sm:table-cell font-mono text-xs">pill (100px)</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Pill Inactive</td>
                <td className="font-mono text-xs">transparent</td>
                <td className="font-mono text-xs">var(--foreground)</td>
                <td className="hidden sm:table-cell font-mono text-xs">pill (100px)</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 09 — 뱃지 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Badges" id="badges" index="09" />

        <div className="flex flex-col gap-8 mb-16">
          {/* 기수 뱃지 — 단색 원칙 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">기수 뱃지 (단색 Primary)</h3>
            <div className="flex flex-wrap gap-3">
              <Badge className="badge-interactive">12기</Badge>
              <Badge className="badge-interactive">11기</Badge>
              <Badge className="badge-interactive">10기</Badge>
            </div>
          </div>
          {/* 기술 태그 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">기술 태그 (Outline Pill)</h3>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Python"].map((t) => (
                <Badge key={t} variant="outline" className="rounded-full badge-interactive">{t}</Badge>
              ))}
            </div>
          </div>
          {/* System Variants */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">System Variants</h3>
            <div className="flex flex-wrap gap-3">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>
          {/* Document Type — NVIDIA badge-tag 참조 */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">Document Type (NVIDIA badge-tag 참조)</h3>
            <div className="flex flex-wrap gap-2">
              {["커리큘럼", "프로젝트", "세미나", "해커톤"].map((t) => (
                <Badge key={t} variant="outline" className="font-mono text-xs uppercase tracking-wider rounded-sm px-2.5 py-1 border-border/40">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 07 — 카드 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Cards" id="cards" index="10" />

        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          {/* Glass Card — 단색 아이콘 배경, 아이콘은 기능적 의미 있는 곳에만 */}
          <div className="p-6 rounded-2xl bg-card/30 backdrop-blur-md elevation-1 card-interactive glass-interactive hover:elevation-2 corner-accent border border-white/5">
            <span className="eyebrow block mb-3">elevation-1</span>
            <h3 className="font-semibold text-lg mb-2 text-white">Glass Card</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              기본 글래스 카드. Stacked shadow Level 1 + inset hairline ring. Corner-accent 브랜드 마커 적용.
            </p>
          </div>

          {/* Track Card — 상단 포인트 라인만 gradient (장식 요소) */}
          <div className="rounded-2xl bg-card/40 backdrop-blur-md overflow-hidden elevation-2 card-interactive glass-interactive hover:elevation-3 border border-white/5">
            <div className="h-[2px] bg-gradient-to-r from-primary to-track-frontend-end" />
            <div className="p-8">
              <span className="eyebrow block mb-3">elevation-2</span>
              <h3 className="font-bold text-lg mb-1 text-white">Track Card</h3>
              <p className="text-muted-foreground text-sm">상단 그라데이션 포인트 라인. 장식 라인에만 그라데이션 적용. Level 2 float shadow.</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          {/* Stat Callout — 단색 텍스트 (NVIDIA callout-stat 참조) */}
          <div className="p-8 rounded-2xl bg-card/30 backdrop-blur-md elevation-2 border-l-2 border-primary card-interactive glass-interactive border border-white/5">
            <span className="eyebrow block mb-2">stat-callout</span>
            <div className="text-5xl font-bold text-primary tracking-tight mb-2 tabular-nums">200+</div>
            <p className="text-sm text-muted-foreground">LIKELION TUK 누적 수료생. 프로젝트 기반 학습으로 실전 역량을 쌓아갑니다.</p>
          </div>

          {/* Feature Card */}
          <div className="p-8 rounded-2xl bg-card/40 backdrop-blur-md elevation-3 card-interactive glass-interactive border border-white/5">
            <span className="eyebrow block mb-3">elevation-3</span>
            <h3 className="font-bold text-lg mb-2 text-white">Feature Card</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">제목 + 설명 패턴. 3–4-up 그리드로 기능 설명에 사용. Level 3 float shadow 적용. 아이콘은 필요 시에만.</p>
          </div>
        </div>

        {/* Vision Card — 특수 컴포넌트: gradient-border */}
        <div className="sm:col-span-2 p-8 rounded-3xl bg-card/20 backdrop-blur-md gradient-border card-interactive overflow-hidden mb-16 relative">
          <span className="eyebrow block mb-3">gradient-border · 특수 장식</span>
          <blockquote className="text-base sm:text-lg font-medium text-center leading-relaxed text-slate-300">
            &quot;Vision Card — <span className="text-white font-semibold">gradient-border</span>는 특수 장식 요소로만 사용. 구조적 윤곽선으로 시선을 집중시킵니다.&quot;
          </blockquote>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 11 — Navigation */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Navigation" id="navigation" index="11" />

        <p className="text-sm text-muted-foreground mb-6">
          NVIDIA의 utility-bar / primary-nav / breadcrumb-bar / sub-nav-strip에 대응하는 네비게이션 시스템. 프로젝트의 실제 구현 패턴을 문서화합니다.
        </p>

        <div className="rounded-2xl overflow-hidden elevation-2 mb-8 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Height</th>
                <th>Background</th>
                <th className="hidden sm:table-cell">Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-white">Primary Nav</td>
                <td className="font-mono text-xs">64px</td>
                <td className="font-mono text-xs">var(--background)</td>
                <td className="hidden sm:table-cell text-muted-foreground">로고 + 메인 네비 + CTA. 글래스 배경 + backdrop-blur</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Breadcrumb</td>
                <td className="font-mono text-xs">auto</td>
                <td className="font-mono text-xs">transparent</td>
                <td className="hidden sm:table-cell text-muted-foreground">현재 위치 표시. caption-md / uppercase / muted</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Sub Nav</td>
                <td className="font-mono text-xs">48px</td>
                <td className="font-mono text-xs">var(--card)</td>
                <td className="hidden sm:table-cell text-muted-foreground">섹션 내 앵커 탭. Tabs 컴포넌트 사용</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Footer</td>
                <td className="font-mono text-xs">auto</td>
                <td className="font-mono text-xs">var(--background)</td>
                <td className="hidden sm:table-cell text-muted-foreground">링크 그리드 + 소셜 아이콘 + 법적 고지</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 네비 데모 */}
        <div className="flex flex-col gap-4 mb-16">
          {/* Primary Nav 미니 데모 */}
          <div className="p-4 rounded-2xl bg-card/40 backdrop-blur-md elevation-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg bg-premium-mesh border border-white/20 flex items-center justify-center font-bold text-slate-900 text-sm relative overflow-hidden">L</div>
              <span className="font-semibold text-sm">LIKELION <span className="text-muted-foreground font-normal">TUK</span></span>
            </div>
            <div className="hidden sm:flex items-center gap-6">
              {["소개", "커리큘럼", "프로젝트", "멤버"].map((l) => (
                <span key={l} className="text-sm text-muted-foreground hover:text-foreground nav-link cursor-pointer">{l}</span>
              ))}
            </div>
            <Button size="sm">지원하기</Button>
          </div>

          {/* Breadcrumb 미니 데모 */}
          <div className="px-4 py-2 rounded-xl bg-card/20">
            <span className="text-xs text-muted-foreground">
              <span className="breadcrumb-link">홈</span> <span className="mx-1.5 text-border">/</span> <span className="breadcrumb-link">프로젝트</span> <span className="mx-1.5 text-border">/</span> <span className="text-foreground">12기 프로젝트</span>
            </span>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 12 — 유틸리티 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Utilities" id="utilities" index="12" />

        {/* 메쉬 그라데이션 데모 — 특수 컴포넌트 */}
        <h3 className="text-lg font-semibold mb-2">Mesh Gradient (Special)</h3>
        <p className="text-sm text-muted-foreground mb-5">메쉬 그라데이션은 히어로/배너/특수 카드에서만 사용하는 장식 효과입니다. 버튼이나 텍스트에 적용하지 않습니다.</p>
        <div className="mb-8 p-8 sm:p-10 rounded-3xl bg-premium-mesh relative overflow-hidden border border-white/20 shadow-xl min-h-[280px] flex flex-col justify-between group">
          <div className="absolute inset-0 bg-noise-overlay pointer-events-none opacity-[0.06]" aria-hidden="true" />
          
          <div className="relative z-10">
            <span className="eyebrow block mb-4 text-sky-800!">
              feature-mesh-band
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
              Your frontend, delivered.
            </h3>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Mesh gradient atmospheric backdrop at section scale. 히어로/배너 스케일에서만 사용.
            </p>
          </div>
          <div className="relative z-10 mt-6 flex flex-wrap justify-between items-center gap-3">
            <TokenCode>.bg-premium-mesh + .bg-noise-overlay</TokenCode>
            <Badge variant="outline" className="border-slate-300 text-slate-800 bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full font-medium">특수 장식</Badge>
          </div>
        </div>

        {/* Glass 유틸리티 */}
        <h3 className="text-lg font-semibold mb-2">Glass</h3>
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 backdrop-blur-md glass-interactive elevation-1">
            <TokenCode>.glass</TokenCode>
            <p className="text-sm mt-2 text-white/90">반투명 글래스모피즘 카드</p>
          </div>
          <div className="p-6 rounded-2xl bg-card/60 border border-white/10 backdrop-blur-lg glass-interactive elevation-1">
            <TokenCode>.glass-strong</TokenCode>
            <p className="text-sm mt-2 text-white/90">불투명도 높은 글래스</p>
          </div>
        </div>

        {/* Gradient 유틸리티 — 특수 컴포넌트 전용 */}
        <h3 className="text-lg font-semibold mb-2">Gradient Decorations (Special Only)</h3>
        <p className="text-sm text-muted-foreground mb-5">그라데이션은 특수 장식 요소에만 적용합니다. 일반 텍스트와 버튼에는 사용하지 않습니다.</p>
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 backdrop-blur-md elevation-1">
            <TokenCode>.gradient-text</TokenCode>
            <p className="text-2xl font-bold mt-2 gradient-text">히어로 전용 장식 텍스트</p>
          </div>
          <div className="p-6 rounded-2xl bg-card/30 backdrop-blur-md gradient-border">
            <TokenCode>.gradient-border</TokenCode>
            <p className="text-sm mt-2 text-white/90">특수 카드 보더 장식 (::before mask)</p>
          </div>
        </div>

        {/* Glow + Noise */}
        <h3 className="text-lg font-semibold mb-2">Effects</h3>
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 backdrop-blur-md glow-orange card-interactive hover:shadow-[0_0_50px_oklch(0.78_0.23_220/0.3)]">
            <TokenCode>.glow-orange</TokenCode>
            <p className="text-sm mt-2 text-white/90">Primary 발광 효과</p>
          </div>
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 backdrop-blur-md glow-aqua card-interactive hover:shadow-[0_0_50px_oklch(0.78_0.23_170/0.3)]">
            <TokenCode>.glow-aqua</TokenCode>
            <p className="text-sm mt-2 text-white/90">Secondary 발광 효과</p>
          </div>
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 backdrop-blur-md elevation-1 corner-accent overflow-hidden card-interactive">
            <TokenCode>.corner-accent</TokenCode>
            <p className="text-sm mt-2 text-white/90">브랜드 포인트 마커 (특수 장식)</p>
          </div>
          <div className="p-6 rounded-2xl bg-card/30 border border-white/5 backdrop-blur-md shimmer-decorator">
            <TokenCode>.shimmer-decorator</TokenCode>
            <p className="text-sm mt-2 text-white/90">시머 라이트 슬라이드 효과</p>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 09 — 아바타 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Avatar" id="avatar" index="13" />
        <div className="flex flex-wrap items-end gap-8 mb-16 p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1">
          {[
            { size: "size-14", label: "56px", initials: "KD" },
            { size: "size-10", label: "40px", initials: "LB" },
            { size: "size-8", label: "32px", initials: "PU", borderClass: "border-primary" },
          ].map((a) => (
            <div key={a.initials} className="flex flex-col items-center gap-2">
              <Avatar className={cn(a.size, "border-2 avatar-interactive", a.borderClass || "border-border")}>
                <AvatarFallback className="bg-muted text-foreground font-semibold text-sm">{a.initials}</AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground font-mono">{a.label}</span>
            </div>
          ))}
          {/* 아바타 스택 */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex -space-x-2">
              {["KD", "LB", "PU", "+3"].map((initials, i) => (
                <Avatar key={initials} className={cn("size-8 border-2 border-background", i === 3 && "bg-muted")}>
                  <AvatarFallback className={cn(
                    "text-xs font-semibold",
                    i === 3 ? "bg-muted text-muted-foreground" : "bg-muted text-foreground"
                  )}>{initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <span className="text-xs text-muted-foreground font-mono">stack</span>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 10 — Empty State */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Empty State" id="empty" index="14" />
        <div className="mb-16">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon"><FolderOpen /></EmptyMedia>
              <EmptyTitle>프로젝트가 없습니다</EmptyTitle>
              <EmptyDescription>해당 기수의 프로젝트가 없습니다.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 11 — 복합 패턴 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Composite Patterns" id="composite" index="15" />

        {/* Hero Glass Badge */}
        <h3 className="text-lg font-semibold mb-4">Hero Glass Badge</h3>
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass animate-pulse-glow">
            <span className="size-2 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">13기 아기사자 모집 중</span>
          </div>
        </div>

        {/* Nav Logo — 특수: 로고 아이콘 박스만 mesh gradient */}
        <h3 className="text-lg font-semibold mb-4">Navigation Logo</h3>
        <div className="flex items-center gap-3 mb-10">
          <div className="size-10 rounded-lg bg-premium-mesh border border-white/20 flex items-center justify-center font-bold text-slate-900 text-lg relative overflow-hidden">
            L
          </div>
          <span className="font-semibold text-lg tracking-tight">
            LIKELION <span className="text-muted-foreground font-normal">TUK</span>
          </span>
        </div>

        {/* Social Icon Buttons — 아이콘 버튼은 기능적이므로 아이콘 사용 적절 */}
        <h3 className="text-lg font-semibold mb-4">Icon Buttons</h3>
        <div className="flex gap-4 mb-10">
          <button className="size-10 rounded-lg glass elevation-1 flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-[var(--scale-hover-lift)] transition-[color,transform] duration-[var(--duration-fast)] cursor-pointer" aria-label="디자인">
            <Palette className="size-5" aria-hidden="true" />
          </button>
          <button className="size-10 rounded-lg glass elevation-1 flex items-center justify-center text-muted-foreground hover:text-secondary hover:scale-[var(--scale-hover-lift)] transition-[color,transform] duration-[var(--duration-fast)] cursor-pointer" aria-label="데이터베이스">
            <Database className="size-5" aria-hidden="true" />
          </button>
        </div>

        {/* Stats Row */}
        <h3 className="text-lg font-semibold mb-4">Stats Row</h3>
        <div className="grid grid-cols-3 gap-8 max-w-lg mb-10 p-6 rounded-2xl bg-card/20 border border-white/5 elevation-1">
          {([
            { value: "12+", label: "기수" },
            { value: "200+", label: "수료생" },
            { value: "50+", label: "프로젝트" },
          ] as const).map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-white tracking-tight tabular-nums stat-interactive">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1.5 font-medium">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Bar — 단색 버튼 */}
        <h3 className="text-lg font-semibold mb-4">Filter Bar</h3>
        <div className="flex flex-wrap gap-2 mb-16">
          <button className="btn-pill-primary btn-pill-sm">전체</button>
          <button className="btn-pill-secondary btn-pill-sm">12기</button>
          <button className="btn-pill-secondary btn-pill-sm">11기</button>
          <button className="btn-pill-secondary btn-pill-sm">10기</button>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 16 — Inline Links */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Inline Links" id="links" index="16" />

        <p className="text-sm text-muted-foreground mb-6">
          본문 내 인라인 링크. Primary 색상 + 밑줄 처리. NVIDIA의 <TokenCode>link-inline</TokenCode> 에 대응.
        </p>

        <div className="p-6 rounded-2xl bg-card/30 border border-white/5 elevation-1 mb-8">
          <p className="text-sm leading-relaxed">
            멋쟁이사자처럼은 국내 최대 규모의 IT 창업 동아리입니다.{" "}
            <a href="#" className="link-animated">공식 홈페이지</a>에서
            자세한 정보를 확인할 수 있으며,{" "}
            <a href="#" className="link-animated">지원 안내 페이지</a>를
            통해 모집 일정을 확인하세요.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden elevation-2 mb-16 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="font-semibold text-white">Color</td><td className="font-mono text-xs">var(--primary) — 하늘색 단색</td></tr>
              <tr><td className="font-semibold text-white">Decoration</td><td className="font-mono text-xs">underline, offset 4px</td></tr>
              <tr><td className="font-semibold text-white">Hover</td><td className="font-mono text-xs">primary/80 (10% 투명도)</td></tr>
              <tr><td className="font-semibold text-white">Font</td><td className="font-mono text-xs">inherit (body-md)</td></tr>
            </tbody>
          </table>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 17 — Do's and Don'ts */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Do's and Don'ts" id="guidelines" index="17" />

        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {/* Do's */}
          <div className="p-6 rounded-2xl bg-card/30 border border-secondary/20 elevation-1">
            <h3 className="text-lg font-semibold text-secondary mb-4 flex items-center gap-2">
              <Check className="size-5" aria-hidden="true" />
              Do
            </h3>
            <ul className="space-y-3">
              {[
                "기본 버튼과 텍스트는 항상 단색(solid color)으로 사용. 그라데이션은 특수 컴포넌트 전용.",
                "그라데이션 적용 시 반드시 메쉬 그라데이션 효과를 사용. 단순 linear-gradient 금지.",
                "아이콘은 기능적 의미가 있는 곳에만 배치. 장식 목적 아이콘 사용 자제.",
                "마케팅 CTA에는 pill (100px radius), 앱 UI에는 system radius (12px) 사용.",
                "Stacked shadow (다중 레이어)로 엘리베이션 구현. 단일 heavy drop-shadow 금지.",
                "메쉬 그라데이션은 히어로/배너/특수 카드에서만 사용. 축소 금지.",
                "카드/콘텐츠 섹션은 64px 리듬으로 배치. 장식적 디바이더 대신 여백으로 분리.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed list-item-slide">
                  <Check className="size-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Don'ts */}
          <div className="p-6 rounded-2xl bg-card/30 border border-destructive/20 elevation-1">
            <h3 className="text-lg font-semibold text-destructive mb-4 flex items-center gap-2">
              <X className="size-5" aria-hidden="true" />
              Don&apos;t
            </h3>
            <ul className="space-y-3">
              {[
                "기본 버튼에 그라데이션 배경 적용하지 않기. 단색 원칙 위반.",
                "일반 본문 텍스트에 gradient-text 적용하지 않기. 히어로 장식 전용.",
                "장식 목적으로 모든 섹션 헤더에 아이콘 넣지 않기. 필요한 곳에만.",
                "브랜드 5색 외의 추가 액센트 컬러 도입하지 않기.",
                "메쉬 그라데이션을 아이콘 스케일로 축소하거나 단색으로 환원하지 않기.",
                "마케팅 pill CTA(100px)와 시스템 radius(12px) 버튼을 같은 행에 혼용하지 않기.",
                "본문 텍스트에 monospace 폰트 사용하지 않기. 코드/기술 라벨 전용.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed list-item-slide">
                  <X className="size-4 text-destructive shrink-0 mt-0.5" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 13 — 반응형 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Responsive Behavior" id="responsive" index="18" />

        <p className="text-sm text-muted-foreground mb-6">
          모바일 퍼스트 반응형 전략. 모든 인터랙티브 요소는 WCAG AA 터치 타겟 (≥ 44×44px) 충족.
        </p>

        <div className="rounded-2xl overflow-hidden elevation-2 mb-16 bg-card/50 backdrop-blur-md border border-white/5">
          <table className="spec-table">
            <thead>
              <tr>
                <th>Breakpoint</th>
                <th>Width</th>
                <th>Key Changes</th>
              </tr>
            </thead>
            <tbody>
              {breakpoints.map((b) => (
                <tr key={b.name}>
                  <td className="font-semibold text-white">{b.name}</td>
                  <td className="font-mono text-xs">{b.width}</td>
                  <td className="text-muted-foreground">{b.changes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}
