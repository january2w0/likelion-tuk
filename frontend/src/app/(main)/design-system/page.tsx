"use client"

import { ArrowRight, Sparkles, FolderOpen, Code, Palette, Database } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty"

/* ─── 색상 팔레트 데이터 ─── */
const coreColors = [
  { name: "background", var: "--background", desc: "페이지 바닥", className: "bg-background" },
  { name: "card", var: "--card", desc: "카드 표면", className: "bg-card" },
  { name: "muted", var: "--muted", desc: "비활성 배경", className: "bg-muted" },
  { name: "primary", var: "--primary", desc: "감귤색 액센트", className: "bg-primary" },
  { name: "secondary", var: "--secondary", desc: "하늘색 액센트", className: "bg-secondary" },
  { name: "destructive", var: "--destructive", desc: "에러/삭제", className: "bg-destructive" },
  { name: "border", var: "--border", desc: "테두리", className: "bg-border" },
]

const textColors = [
  { name: "foreground", className: "text-foreground", sample: "기본 텍스트" },
  { name: "muted-foreground", className: "text-muted-foreground", sample: "보조 텍스트" },
  { name: "primary", className: "text-primary", sample: "감귤색 텍스트" },
  { name: "secondary", className: "text-secondary", sample: "하늘색 텍스트" },
  { name: "destructive", className: "text-destructive", sample: "에러 텍스트" },
]

const trackColors = [
  { name: "기획/디자인", gradient: "from-track-design to-track-design-end" },
  { name: "프론트엔드", gradient: "from-primary to-track-frontend-end" },
  { name: "백엔드", gradient: "from-secondary to-track-backend-end" },
]

/* ─── 섹션 헤더 컴포넌트 ─── */
function SectionHeader({ title, id }: { title: string; id: string }) {
  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <Separator className="mb-8" />
    </div>
  )
}

/* ─── 메인 페이지 ─── */
export default function DesignSystemPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* 헤더 */}
        <div className="mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">디자인 시스템</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            LIKELION TUK 프로젝트의 디자인 토큰, 유틸리티 클래스, 컴포넌트를 한눈에 확인합니다.
          </p>
          {/* 네비게이션 */}
          <nav className="flex flex-wrap gap-2 mt-6">
            {["colors", "typography", "utilities", "buttons", "badges", "cards", "avatar", "empty"].map((id) => (
              <Button key={id} asChild variant="outline" size="sm" className="glass">
                <a href={`#${id}`}>{id}</a>
              </Button>
            ))}
          </nav>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 색상 토큰 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Colors" id="colors" />

        {/* Core Colors */}
        <h3 className="text-lg font-semibold mb-4">Core Palette</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 mb-10">
          {coreColors.map((c) => (
            <div key={c.name} className="flex flex-col gap-2">
              <div className={cn("h-20 rounded-xl border border-border/30", c.className)} />
              <span className="text-sm font-medium">{c.name}</span>
              <code className="text-xs text-muted-foreground">{c.var}</code>
            </div>
          ))}
        </div>

        {/* Text Colors */}
        <h3 className="text-lg font-semibold mb-4">Text Colors</h3>
        <div className="flex flex-col gap-3 mb-10 p-6 rounded-2xl glass">
          {textColors.map((c) => (
            <div key={c.name} className="flex items-center justify-between">
              <span className={cn("text-base font-medium", c.className)}>{c.sample}</span>
              <code className="text-xs text-muted-foreground">{c.className}</code>
            </div>
          ))}
        </div>

        {/* Track Colors */}
        <h3 className="text-lg font-semibold mb-4">Track Gradients</h3>
        <div className="grid sm:grid-cols-3 gap-4 mb-16">
          {trackColors.map((t) => (
            <div key={t.name} className="flex flex-col gap-2">
              <div className={cn("h-16 rounded-xl bg-gradient-to-r", t.gradient)} />
              <span className="text-sm font-medium">{t.name}</span>
              <code className="text-xs text-muted-foreground">{t.gradient}</code>
            </div>
          ))}
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 타이포그래피 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Typography" id="typography" />
        <div className="flex flex-col gap-6 mb-16 p-8 rounded-3xl glass">
          <div>
            <code className="text-xs text-muted-foreground block mb-1">hero-display — text-7xl / bold</code>
            <p className="text-7xl font-bold tracking-tight">함께 도전하는</p>
          </div>
          <Separator />
          <div>
            <code className="text-xs text-muted-foreground block mb-1">section-title — text-4xl / bold</code>
            <p className="text-4xl font-bold">학습 <span className="gradient-text">트랙</span></p>
          </div>
          <Separator />
          <div>
            <code className="text-xs text-muted-foreground block mb-1">title-lg — text-xl / bold</code>
            <p className="text-xl font-bold">프로젝트 이름</p>
          </div>
          <Separator />
          <div>
            <code className="text-xs text-muted-foreground block mb-1">title-md — text-lg / semibold</code>
            <p className="text-lg font-semibold">팀원 이름</p>
          </div>
          <Separator />
          <div>
            <code className="text-xs text-muted-foreground block mb-1">body-md — text-sm / normal</code>
            <p className="text-sm leading-relaxed text-muted-foreground">
              멋쟁이사자처럼은 국내 최대 규모의 IT 창업 동아리입니다.
              비전공자도 개발을 배워 자신만의 서비스를 만들 수 있도록 돕습니다.
            </p>
          </div>
          <Separator />
          <div>
            <code className="text-xs text-muted-foreground block mb-1">caption — text-xs / medium</code>
            <p className="text-xs font-medium text-muted-foreground">12기 · 프론트엔드 리드</p>
          </div>
          <Separator />
          <div>
            <code className="text-xs text-muted-foreground block mb-1">font-mono — Geist Mono</code>
            <p className="font-mono text-sm text-muted-foreground">const greeting = &quot;안녕하세요&quot;;</p>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 유틸리티 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Utilities" id="utilities" />
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {/* Glass */}
          <div className="flex flex-col gap-3">
            <div className="p-6 rounded-2xl glass">
              <code className="text-xs text-muted-foreground">.glass</code>
              <p className="text-sm mt-2">반투명 글래스모피즘 카드</p>
            </div>
            <div className="p-6 rounded-2xl glass-strong">
              <code className="text-xs text-muted-foreground">.glass-strong</code>
              <p className="text-sm mt-2">불투명도 높은 글래스</p>
            </div>
          </div>

          {/* Gradient & Glow */}
          <div className="flex flex-col gap-3">
            <div className="p-6 rounded-2xl glass">
              <code className="text-xs text-muted-foreground">.gradient-text</code>
              <p className="text-2xl font-bold mt-2 gradient-text">oklab 그라데이션 텍스트</p>
            </div>
            <div className="p-6 rounded-2xl glass gradient-border">
              <code className="text-xs text-muted-foreground">.gradient-border</code>
              <p className="text-sm mt-2">그라데이션 보더 (::before)</p>
            </div>
          </div>

          {/* Glow */}
          <div className="p-6 rounded-2xl glass glow-orange">
            <code className="text-xs text-muted-foreground">.glow-orange</code>
            <p className="text-sm mt-2">Primary 발광 효과</p>
          </div>
          <div className="p-6 rounded-2xl glass glow-aqua">
            <code className="text-xs text-muted-foreground">.glow-aqua</code>
            <p className="text-sm mt-2">Secondary 발광 효과</p>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 버튼 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Buttons" id="buttons" />
        <div className="flex flex-col gap-8 mb-16">
          {/* Primary CTA */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">Primary CTA (Gradient)</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-semibold glow-orange">
                지원하기
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button size="default" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-semibold">
                확인
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-semibold">
                Small
              </Button>
            </div>
          </div>

          {/* Default / Variants */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">Variants</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline" className="glass border-border/50">Outline Glass</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>

          {/* With Icons */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">With Icons (data-icon)</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button>
                <Sparkles data-icon="inline-start" />
                아이콘 시작
              </Button>
              <Button variant="ghost" className="group">
                전체 보기
                <ArrowRight data-icon="inline-end" className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 뱃지 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Badges" id="badges" />
        <div className="flex flex-col gap-6 mb-16">
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">기수 뱃지 (Gradient)</h3>
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">12기</Badge>
              <Badge className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">11기</Badge>
              <Badge className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">10기</Badge>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">기술 태그 (Outline Pill)</h3>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Python"].map((t) => (
                <Badge key={t} variant="outline" className="rounded-full">{t}</Badge>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted-foreground">Variants</h3>
            <div className="flex flex-wrap gap-3">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 카드 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Cards" id="cards" />
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {/* Glass Card */}
          <div className="p-6 rounded-2xl glass hover:glow-orange transition-all duration-300">
            <div className="size-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
              <Code className="size-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Glass Card</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              기본 글래스 카드. hover:glow-orange 효과 포함.
            </p>
          </div>

          {/* Track Card */}
          <div className="rounded-3xl glass overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-primary to-track-frontend-end" />
            <div className="p-8">
              <div className="size-14 rounded-2xl bg-gradient-to-br from-primary to-track-frontend-end flex items-center justify-center mb-6">
                <Code className="size-7 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-1">Track Card</h3>
              <p className="text-muted-foreground text-sm">상단 그라데이션 바 + 아이콘</p>
            </div>
          </div>

          {/* Vision Card */}
          <div className="sm:col-span-2 p-8 rounded-3xl glass gradient-border overflow-hidden">
            <blockquote className="text-xl font-medium text-center leading-relaxed">
              &quot;Vision Card — <span className="gradient-text">gradient-border</span>로 강조&quot;
            </blockquote>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* 아바타 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Avatar" id="avatar" />
        <div className="flex flex-wrap items-center gap-6 mb-16">
          <div className="flex flex-col items-center gap-2">
            <Avatar className="size-14 border-2 border-border">
              <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-foreground font-semibold">KD</AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">size-14</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Avatar className="size-10 border-2 border-border">
              <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-foreground font-semibold text-sm">LB</AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">size-10</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Avatar className="size-8 border-2 border-primary">
              <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-foreground font-semibold text-xs">PU</AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">size-8 + border-primary</span>
          </div>
        </div>

        {/* ════════════════════════════════════════ */}
        {/* Empty State */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Empty State" id="empty" />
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
        {/* 복합 패턴 */}
        {/* ════════════════════════════════════════ */}
        <SectionHeader title="Composite Patterns" id="composite" />

        {/* Glass Badge (Hero) */}
        <h3 className="text-lg font-semibold mb-4">Hero Glass Badge</h3>
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
            <Sparkles className="size-4 text-primary" />
            <span className="text-sm text-muted-foreground">13기 아기사자 모집 중</span>
          </div>
        </div>

        {/* Nav Logo */}
        <h3 className="text-lg font-semibold mb-4">Navigation Logo</h3>
        <div className="flex items-center gap-3 mb-10">
          <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-primary-foreground text-lg">
            L
          </div>
          <span className="font-semibold text-lg tracking-tight">
            LIKELION <span className="text-muted-foreground font-normal">TUK</span>
          </span>
        </div>

        {/* Social Icon Buttons */}
        <h3 className="text-lg font-semibold mb-4">Social Icon Buttons</h3>
        <div className="flex gap-4 mb-10">
          <div className="size-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-orange transition-all cursor-pointer">
            <Palette className="size-5" />
          </div>
          <div className="size-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-secondary hover:glow-aqua transition-all cursor-pointer">
            <Database className="size-5" />
          </div>
        </div>

        {/* Stats */}
        <h3 className="text-lg font-semibold mb-4">Stats Row</h3>
        <div className="grid grid-cols-3 gap-8 max-w-lg mb-10">
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text">12+</div>
            <div className="text-sm text-muted-foreground mt-1">기수</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text">200+</div>
            <div className="text-sm text-muted-foreground mt-1">수료생</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text">50+</div>
            <div className="text-sm text-muted-foreground mt-1">프로젝트</div>
          </div>
        </div>

        {/* Filter Bar */}
        <h3 className="text-lg font-semibold mb-4">Filter Bar</h3>
        <div className="flex flex-wrap gap-2 mb-16">
          <Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">전체</Button>
          <Button variant="outline" size="sm" className="glass">12기</Button>
          <Button variant="outline" size="sm" className="glass">11기</Button>
          <Button variant="outline" size="sm" className="glass">10기</Button>
        </div>

      </div>
    </div>
  )
}
