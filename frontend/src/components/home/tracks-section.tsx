import { Palette, Code, Database, FolderOpen, ArrowRight } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

// ==========================================
// 1. 기획 (PM Track) 프리미엄 비주얼 아트
// ==========================================
function PMTrackVisual() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden flex flex-col justify-between p-6 select-none bg-[#090a0f] transition-all duration-700">
      {/* 앰비언트 백그라운드 블러 광원 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />
      
      {/* Vercel/Linear 스타일의 세련된 윈도우 인터페이스 모형 */}
      <div className="flex items-center justify-between bg-white/[0.02] border border-white/[0.05] rounded-xl px-3 py-2 backdrop-blur-md relative z-10 w-full shadow-lg">
        <div className="flex items-center gap-2">
          <FolderOpen className="size-3.5 text-cyan-400" />
          <span className="text-[10px] font-mono font-semibold text-white/70">New Projects</span>
        </div>
        <div className="size-1.5 rounded-full bg-cyan-400 animate-pulse" />
      </div>

      {/* 기획 및 제품 요구사항 와이어프레임 컴포넌트 */}
      <div className="flex-1 flex flex-col justify-center gap-2.5 relative z-10 w-full mt-3">
        {/* 미니 검색창 / 백로그 인풋 모형 */}
        <div className="bg-white/[0.03] border border-white/[0.05] rounded-xl px-3 py-2 flex items-center justify-between shadow-inner">
          <span className="text-[9px] text-white/40 font-mono">Ask anything, @ to mention, / for actions</span>
        </div>

        {/* AI & 전략 배지 마크 */}
        <div className="flex gap-1.5">
          <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[8px] font-mono px-2 py-0.5 rounded-lg font-semibold">
            + Gemini 3.5 Flash
          </div>
          <div className="bg-white/5 border border-white/10 text-white/50 text-[8px] font-mono px-2 py-0.5 rounded-lg">
            📋 Local
          </div>
        </div>
      </div>

      {/* 중앙 메인 타이포 브랜딩 */}
      <div className="mt-auto relative z-10 text-center pb-2">
        <span className="text-xl font-bold text-white tracking-tight drop-shadow-md font-mono">
          Antigravity 2.0
        </span>
      </div>
    </div>
  )
}

// ==========================================
// 2. 디자인 (Design Track) 프리미엄 비주얼 아트
// ==========================================
function DesignTrackVisual() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden flex flex-col justify-between p-6 select-none bg-[#090a0f] transition-all duration-700">
      {/* 백그라운드 구름 및 무지개 메쉬 그라데이션 구체 */}
      <div className="absolute top-[-10%] right-[-10%] w-56 h-56 bg-gradient-to-tr from-cyan-400/20 via-sky-500/20 to-indigo-500/25 rounded-full blur-2xl" />
      
      {/* 구름 모양 SVG 백그라운드 레이어 */}
      <div className="absolute top-5 left-6 opacity-15 text-cyan-400">
        <svg width="72" height="45" viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 40C12.5 40 7.8 36.1 6.3 30.9C2.7 29.5 0 26.1 0 22C0 17.5 3.3 13.8 7.7 13.1C10.1 5.6 17.1 0 25.5 0C34.5 0 42.1 6.5 43.7 15.1C44.7 14.7 45.8 14.5 47 14.5C53.6 14.5 59 19.9 59 26.5C59 33.1 53.6 38.5 47 38.5H18" fill="currentColor"/>
        </svg>
      </div>

      {/* 안드로이드 캐릭터 또는 둥근 로봇 헤드 심볼 */}
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-32 h-20 opacity-30 bg-gradient-to-t from-emerald-500 to-cyan-400 rounded-t-full filter blur-[1px]">
        <div className="absolute top-4 left-6 size-2 rounded-full bg-slate-950" />
        <div className="absolute top-4 right-6 size-2 rounded-full bg-slate-950" />
      </div>

      {/* 크고 매끄러운 그라데이션 마우스 포인터 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg width="96" height="96" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_12px_24px_rgba(14,165,233,0.35)] animate-subtle-float">
          <defs>
            <linearGradient id="cursorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="50%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#14b8a6" />
            </linearGradient>
          </defs>
          <path d="M20 15L55 50L38.5 52.5L50 72L42.5 76L31 56.5L15 63.5L20 15Z" fill="url(#cursorGrad)" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* 중앙 그래픽 캡션 */}
      <div className="mt-auto relative z-10 text-center pb-2 w-full">
        <span className="text-xl font-bold text-white tracking-tight drop-shadow-md font-sans">
          Creative UI/UX
        </span>
      </div>
    </div>
  )
}

// ==========================================
// 3. 프론트엔드 (Frontend Track) 프리미엄 비주얼 아트
// ==========================================
function FrontendTrackVisual() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden flex flex-col justify-between p-6 select-none bg-[#090a0f] transition-all duration-700">
      {/* 앰비언트 하단 블루 블러 글로우 */}
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />
      
      {/* 개발 컴포넌트 윈도우 인터페이스 모형 */}
      <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl px-3 py-2.5 backdrop-blur-md relative z-10 w-full shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono font-semibold text-white/50 bg-white/5 px-2 py-0.5 rounded">/teamwork-preview</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="size-1.5 rounded-full bg-white/20" />
            <div className="size-1.5 rounded-full bg-white/20" />
          </div>
        </div>
      </div>

      {/* 프론트엔드 칩 모형 */}
      <div className="flex-1 flex flex-col justify-center gap-2 relative z-10 w-full mt-3">
        <div className="flex gap-1.5 items-center">
          <div className="bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[8px] font-mono px-2 py-0.5 rounded-lg font-semibold">
            + Gemini 3.5 Flash
          </div>
          <div className="bg-white/5 border border-white/10 text-white/50 text-[8px] font-mono px-2 py-0.5 rounded-lg">
            📋 Local
          </div>
        </div>
      </div>

      {/* 중앙 에이전트 텍스트 */}
      <div className="mt-auto relative z-10 text-center pb-2">
        <span className="text-xl font-bold text-white tracking-tight drop-shadow-md font-sans">
          Agent Teams
        </span>
      </div>
    </div>
  )
}

// ==========================================
// 4. 백엔드 (Backend Track) 프리미엄 비주얼 아트
// ==========================================
function BackendTrackVisual() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden flex flex-col justify-between p-6 select-none bg-[#090a0f] transition-all duration-700">
      {/* 우주적 네트워킹과 데이터 흐름의 앰비언트 환경 */}
      <div className="absolute inset-0 opacity-15 bg-noise-overlay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl" />
      
      {/* 백엔드 네트워크 분산 망 구조 SVG */}
      <div className="absolute inset-0 opacity-25">
        <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="40" cy="50" r="2.5" fill="#14b8a6" />
          <circle cx="160" cy="70" r="2" fill="#14b8a6" />
          <circle cx="100" cy="110" r="3.5" fill="#67e8f9" />
          <circle cx="70" cy="150" r="2" fill="#14b8a6" />
          <circle cx="130" cy="160" r="2.5" fill="#0ea5e9" />
          
          <line x1="40" y1="50" x2="100" y2="110" stroke="white" strokeWidth="0.5" strokeDasharray="2 3" />
          <line x1="160" y1="70" x2="100" y2="110" stroke="white" strokeWidth="0.5" strokeDasharray="2 3" />
          <line x1="70" y1="150" x2="100" y2="110" stroke="white" strokeWidth="0.5" strokeDasharray="2 3" />
          <line x1="130" y1="160" x2="100" y2="110" stroke="white" strokeWidth="0.5" strokeDasharray="2 3" />
        </svg>
      </div>

      {/* 무지개 그라데이션을 머금은 픽셀 LIKELION 'L' 심볼 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_12px_24px_rgba(20,184,166,0.35)] animate-pulse-glow">
          <defs>
            <linearGradient id="pixelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="35%" stopColor="#0ea5e9" />
              <stop offset="70%" stopColor="#a5f3fc" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <path d="M 36,20 H 48 V 64 H 68 V 76 H 36 Z" fill="url(#pixelGrad)" stroke="white" strokeWidth="1.5" strokeLinejoin="bevel"/>
        </svg>
      </div>

      {/* 중앙 CLI 정보 텍스트 */}
      <div className="mt-auto relative z-10 text-center pb-2 w-full">
        <span className="text-xl font-bold text-white tracking-tight drop-shadow-md font-mono">
          Antigravity CLI
        </span>
      </div>
    </div>
  )
}

// ==========================================
// 트랙별 속성 데이터 구성 (4대 트랙)
// ==========================================
const tracks = [
  {
    id: "pm",
    title: "기획",
    subtitle: "PM Track",
    visual: PMTrackVisual,
    description:
      "서비스의 가치를 발굴하고 요구사항을 체계적으로 정의합니다. 로드맵과 와이어프레임을 주도적으로 설계하여 최고의 유저 가치를 창출합니다.",
    skills: ["Product Management", "Wireframing", "Roadmap", "Data Analysis"],
    date: "2026 Season",
    category: "Planning",
  },
  {
    id: "design",
    title: "디자인",
    subtitle: "UI/UX Design Track",
    visual: DesignTrackVisual,
    description:
      "사용자 중심의 완벽한 가이드라인을 설계하고 매력적인 비주얼을 제공합니다. Figma 디자인 시스템 구축과 프로토타이핑을 깊게 탐구합니다.",
    skills: ["Figma", "UI/UX Design", "Design System", "Prototyping"],
    date: "2026 Season",
    category: "Design",
  },
  {
    id: "frontend",
    title: "프론트엔드",
    subtitle: "Frontend Track",
    visual: FrontendTrackVisual,
    description:
      "사용자가 터치하고 교감하는 아름다운 모던 웹 인터페이스를 구현합니다. React, Next.js 및 풍부한 마이크로 애니메이션 모션을 탑재합니다.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    date: "2026 Season",
    category: "Frontend",
  },
  {
    id: "backend",
    title: "백엔드",
    subtitle: "Backend Track",
    visual: BackendTrackVisual,
    description:
      "대용량 트래픽에 유연히 대응하는 서버 시스템과 안정적인 인프라를 설계합니다. 고해상도 데이터 모델링과 완벽한 API 코어를 서빙합니다.",
    skills: ["Node.js", "Express", "Database", "AWS"],
    date: "2026 Season",
    category: "Backend",
  },
]

export function TracksSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-mesh-dark">
      {/* 백그라운드 노이즈 질감 */}
      <div className="absolute inset-0 bg-noise-overlay pointer-events-none opacity-[0.04]" aria-hidden="true" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* 섹션 헤더 (디자인 시스템 에센셜) */}
        <div className="max-w-3xl mx-auto text-center mb-20 scroll-reveal is-visible">
          <h2 className="text-[28px] sm:text-[42px] font-extrabold text-white tracking-tight leading-tight text-balance">
            나에게 딱 맞는
            <br />
            <span className="text-primary font-black">학습 트랙</span>을 선택하세요
          </h2>
        </div>

        {/* 4대 트랙 그리드 카드 레이아웃 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 max-w-7xl mx-auto stagger-grid">
          {tracks.map((track, index) => {
            const VisualComponent = track.visual
            return (
              <div
                key={track.id}
                className="group relative flex flex-col h-full bg-transparent overflow-hidden card-interactive"
                style={{ "--i": index } as React.CSSProperties}
              >
                {/* 1. 상단 비주얼 영역 (레퍼런스 카드 썸네일 완벽 재현) */}
                <div className="relative aspect-square rounded-[24px] overflow-hidden bg-[#0a0b10] border border-white/5 mb-6 group-hover:border-white/10 transition-colors duration-500 shadow-2xl">
                  <VisualComponent />
                </div>

                {/* 2. 텍스트 정보 영역 */}
                <div className="flex flex-col flex-1 px-1">
                  {/* 트랙 타이틀 */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight tracking-tight group-hover:text-primary transition-colors">
                    {track.title}
                  </h3>


                  {/* 트랙 설명 */}
                  <p className="text-sm text-muted-foreground/80 leading-relaxed mb-6 flex-1 text-pretty">
                    {track.description}
                  </p>

                  {/* 핵심 스킬 뱃지 */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {track.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="outline" 
                        className="rounded-full bg-white/[0.02] border-white/5 text-[10px] font-semibold px-2.5 py-0.5 text-muted-foreground/80 font-mono tracking-wide"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  {/* 커리큘럼 연결 링크 (디자인 시스템의 link-animated 및 motion 토큰 탑재) */}
                  <div className="mt-auto pt-2">
                    <Link
                      href={`/docs/${track.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-primary transition-colors link-animated group/link cursor-pointer"
                    >
                      커리큘럼 보기
                      <ArrowRight 
                        className="size-4 group-hover/link:translate-x-1 transition-transform duration-300 ease-[var(--ease-spring)]" 
                      />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

