"use client"

import { useState } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const teamMembers = [
  // ==========================================
  // 2026년 운영진 (14기 - 9인)
  // ==========================================
  {
    year: "2026",
    name: "김대표",
    role: "대표 / General Director",
    cohort: "14기",
    message: "새로운 2026년, 한계를 돌파하는 창의적인 도전과 성장의 여정을 시작합니다.",
    avatar: "KD",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2026",
    name: "이부대표",
    role: "부대표 / Vice Director",
    cohort: "14기",
    message: "혁신은 작은 도전에서 출발합니다. 언제나 여러분 곁에서 최고의 파트너가 되겠습니다.",
    avatar: "LB",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2026",
    name: "박기획",
    role: "기획 리드 / Product Manager Lead",
    cohort: "14기",
    message: "아이디어를 살아 움직이는 스펙으로 도출하고, 팀이 나아갈 명확한 마일스톤을 제시합니다.",
    avatar: "PG",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2026",
    name: "최디자인",
    role: "디자인 리드 / Product Design Lead",
    cohort: "14기",
    message: "유저의 행동 심리를 설계하고, 화려함보다 사용성 높은 정제된 가이드라인을 그립니다.",
    avatar: "CD",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2026",
    name: "정프론트",
    role: "프론트엔드 리드 / Frontend Lead",
    cohort: "14기",
    message: "Next.js 16과 마이크로 모션의 정교한 접합으로, 최상의 웹 브라우징 쾌감을 제공합니다.",
    avatar: "JP",
    colorClass: "border-primary/50 text-primary",
  },
  {
    year: "2026",
    name: "강백엔드",
    role: "백엔드 리드 / Backend Lead",
    cohort: "14기",
    message: "대용량 동시 요청도 버텨내는 강력한 서버 노드와 안전한 보안 인프라를 전담 구축합니다.",
    avatar: "KB",
    colorClass: "border-secondary/50 text-secondary",
  },
  {
    year: "2026",
    name: "성홍보",
    role: "홍보팀장 / Marketing & PR Lead",
    cohort: "14기",
    message: "LIKELION TUK의 찬란한 순간과 가치를 담은 스토리를 카드뉴스와 미디어로 널리 전파합니다.",
    avatar: "SH",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2026",
    name: "유교육F",
    role: "프론트엔드 교육팀장 / Frontend Mentor",
    cohort: "14기",
    message: "부원 한 분 한 분이 코딩의 재미를 깨닫고 스스로 성장할 수 있도록 끝까지 함께 달리겠습니다.",
    avatar: "YF",
    colorClass: "border-primary/50 text-primary",
  },
  {
    year: "2026",
    name: "도교육B",
    role: "백엔드 교육팀장 / Backend Mentor",
    cohort: "14기",
    message: "복잡한 데이터의 흐름과 기초 아키텍처 이론을 비전공자도 쉽게 깨우치도록 정성껏 서포트합니다.",
    avatar: "DB",
    colorClass: "border-secondary/50 text-secondary",
  },
  // ==========================================
  // 2025년 운영진 (13기 - 9인)
  // ==========================================
  {
    year: "2025",
    name: "윤대표",
    role: "대표 / General Director",
    cohort: "13기",
    message: "전 부원이 가치 있는 프로토타입을 배출하고 함께 협업하는 멋진 상생 생태계를 구축합니다.",
    avatar: "YD",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2025",
    name: "한부대표",
    role: "부대표 / Vice Director",
    cohort: "13기",
    message: "동료들의 실패가 가장 위대한 배움의 씨앗이 되도록 곁에서 든든하게 보호하고 격려하겠습니다.",
    avatar: "HB",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2025",
    name: "신기획",
    role: "기획 리드 / Product Manager Lead",
    cohort: "13기",
    message: "사용자 분석 리서치를 통해 비즈니스의 진짜 문제점을 타격하는 명쾌한 제품 전략을 정의합니다.",
    avatar: "SG",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2025",
    name: "임디자인",
    role: "디자인 리드 / Product Design Lead",
    cohort: "13기",
    message: "Figma를 통한 고성능 프로토타이핑과 재사용성 높은 정교한 디자인 시스템을 구축 및 배포합니다.",
    avatar: "ID",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2025",
    name: "최프론트",
    role: "프론트엔드 리드 / Frontend Lead",
    cohort: "13기",
    message: "React와 정교한 모션 토큰을 유기적으로 결합하여, 유저에게 감동을 주는 고품격 화면을 설계합니다.",
    avatar: "CF",
    colorClass: "border-primary/50 text-primary",
  },
  {
    year: "2025",
    name: "정백엔드",
    role: "백엔드 리드 / Backend Lead",
    cohort: "13기",
    message: "탄탄하고 결함 없는 데이터베이스 아키텍처로 거대하고 안정적인 핵심 비즈니스 로직을 서빙합니다.",
    avatar: "JB",
    colorClass: "border-secondary/50 text-secondary",
  },
  {
    year: "2025",
    name: "민마케팅",
    role: "홍보팀장 / Marketing & PR Lead",
    cohort: "13기",
    message: "감각적인 비주얼 스토리텔링과 브랜딩 기획으로 LIKELION TUK의 사회적 영향력을 확장합니다.",
    avatar: "MM",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2025",
    name: "신교육F",
    role: "프론트엔드 교육팀장 / Frontend Mentor",
    cohort: "13기",
    message: "자신만의 토이 프로젝트를 스스로 온전히 완성해내는 짜릿한 기쁨을 함께 나누어 드리겠습니다.",
    avatar: "SF",
    colorClass: "border-primary/50 text-primary",
  },
  {
    year: "2025",
    name: "황교육B",
    role: "백엔드 교육팀장 / Backend Mentor",
    cohort: "13기",
    message: "서버 배포의 막연한 두려움을 지워내고, 클라우드 아키텍처 설계의 재미를 1:1로 지도합니다.",
    avatar: "HB",
    colorClass: "border-secondary/50 text-secondary",
  },
  // ==========================================
  // 2024년 운영진 (12기 - 9인)
  // ==========================================
  {
    year: "2024",
    name: "조대표",
    role: "대표 / General Director",
    cohort: "12기",
    message: "학업과 현업의 경계를 가볍게 허물고, 실전 협업 프로젝트를 통해 최고의 인재를 육성합니다.",
    avatar: "JD",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2024",
    name: "서부대표",
    role: "부대표 / Vice Director",
    cohort: "12기",
    message: "혼자 가면 빨리 가지만 함께 가면 더 멀리 갑니다. 부원 모두의 완주를 위해 묵묵히 뜁니다.",
    avatar: "SD",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2024",
    name: "송기획",
    role: "기획 리드 / Product Manager Lead",
    cohort: "12기",
    message: "기획은 비즈니스의 작은 씨앗을 심는 과정입니다. 사용자 목소리를 데이터와 사양서로 명확히 증명합니다.",
    avatar: "SK",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2024",
    name: "권디자인",
    role: "디자인 리드 / Product Design Lead",
    cohort: "12기",
    message: "심플하고 직관적인 UI 가이드를 제시하여 개발자와 사용자 모두가 편안한 최적의 밸런스를 맞춥니다.",
    avatar: "GD",
    colorClass: "border-[#67e8f9]/50 text-[#67e8f9]",
  },
  {
    year: "2024",
    name: "강프론트",
    role: "프론트엔드 리드 / Frontend Lead",
    cohort: "12기",
    message: "기본에 충실한 표준 구조가 언제나 가장 강력합니다. 시각적 접근성과 안전한 성능에 집중합니다.",
    avatar: "KP",
    colorClass: "border-primary/50 text-primary",
  },
  {
    year: "2024",
    name: "윤백엔드",
    role: "백엔드 리드 / Backend Lead",
    cohort: "12기",
    message: "시스템 성능 극대화 및 미세 쿼리 튜닝 작업을 전담하여, 부하 트래픽 시 지연 없는 운영을 제공합니다.",
    avatar: "YB",
    colorClass: "border-secondary/50 text-secondary",
  },
]

const years = ["2026", "2025", "2024"]

export function TeamSection() {
  const [activeYear, setActiveYear] = useState("2026")

  const filteredMembers = teamMembers.filter((m) => m.year === activeYear)

  return (
    <section className="py-24 relative overflow-hidden bg-transparent">
      {/* 극도로 절제된 백그라운드 노이즈 질감 */}
      <div className="absolute inset-0 bg-noise-overlay pointer-events-none opacity-[0.02]" aria-hidden="true" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* 섹션 헤더 (디자인 시스템 에센셜 및 단색 타이포 위계) */}
        <div className="max-w-3xl mx-auto text-center mb-20 scroll-reveal is-visible">
          <h2 className="text-[28px] sm:text-[42px] font-extrabold text-white tracking-tight leading-tight text-balance">
            성장을 함께하는,
            <br />
            <span className="text-primary font-black">운영진들</span>을 소개합니다
          </h2>
        </div>

        {/* Vercel Pill 스타일의 연도별 알약 필터 탭 바 */}
        <div className="flex justify-center mb-14 relative z-20">
          <div className="inline-flex p-1 bg-card/65 backdrop-blur-xl border border-white/[0.05] rounded-full shadow-2xl">
            {years.map((year) => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={cn(
                  "px-5 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer relative",
                  activeYear === year
                    ? "bg-primary text-slate-950 font-extrabold shadow-md scale-[1.03]"
                    : "text-muted-foreground hover:text-white"
                )}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* 팀 그리드 레이아웃 (activeYear 키 바인딩을 통해 탭 전환 시마다 부드러운 스태거 진입 렌더링 유발) */}
        <div 
          key={activeYear}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto stagger-grid"
        >
          {filteredMembers.map((member, index) => (
            <div
              key={member.name}
              className={cn(
                "group p-6 rounded-2xl bg-card/60 backdrop-blur-xl border border-white/[0.04]",
                "card-interactive glass-interactive elevation-1 relative overflow-hidden transition-all duration-300"
              )}
              style={{ "--i": index } as React.CSSProperties}
            >
              <div className="flex items-start gap-5 relative z-10 h-full">
                {/* 1. 정갈하고 체계적인 모노톤 아바타 (소속 닷 포인트) */}
                <div className="relative shrink-0">
                  <div className={cn(
                    "size-14 rounded-full p-[1px] border transition-transform duration-300 group-hover:scale-105 bg-white/[0.02]",
                    member.colorClass
                  )}>
                    <Avatar className="w-full h-full border-none rounded-full">
                      <AvatarFallback className="bg-[#090a0f] text-white font-mono text-sm font-bold flex items-center justify-center relative overflow-hidden">
                        <span className="relative z-10 tracking-widest text-white/90">{member.avatar}</span>
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  {/* 소속 트랙 닷 표시 */}
                  <span className={cn("absolute bottom-0 right-0 size-2.5 rounded-full border border-[#090a0f] shadow-sm", member.colorClass.split(" ")[1])} />
                </div>

                {/* 2. 상세 텍스트 정보 영역 */}
                <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
                  <div>
                    {/* 이름 & 기수 뱃지 */}
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-base text-white tracking-tight group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                      <Badge 
                        variant="outline" 
                        className="rounded-full bg-white/[0.02] border-white/5 text-[9px] font-semibold px-2 py-0.5 text-muted-foreground/60 font-mono"
                      >
                        {member.cohort}
                      </Badge>
                    </div>

                    {/* 역할 단색 텍스트 (.eyebrow 규칙 준수) */}
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-primary mb-3">
                      {member.role}
                    </p>
                  </div>

                  {/* 멤버 한마디 메시지 (정갈한 본문 서체 및 얇은 하이라인 테두리) */}
                  <div className="relative pl-3 border-l border-white/[0.06] mt-1 py-0.5">
                    <p className="text-xs text-muted-foreground leading-relaxed font-sans text-pretty">
                      {member.message}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
