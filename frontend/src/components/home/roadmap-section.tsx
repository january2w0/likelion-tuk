"use client"

import { useRef, useEffect, useState } from "react"

const activities = [
  {
    title: "주간 세션",
    englishTitle: "Weekly Session",
    description: "매주 진행되는 정기 세션으로, 개발 기초부터 심화 트랙별(Frontend, Backend 등) 교육과 실습을 진행하며 탄탄한 코딩 실력을 다집니다.",
    image: "/images/weekly_session.png",
    glowColor: "rgba(14, 165, 233, 0.25)",
    tag: "교육 & 세션"
  },
  {
    title: "프로젝트",
    englishTitle: "Project Collaboration",
    description: "기획자, 디자이너, 개발자가 하나의 팀을 이루어 아이디어를 실제 작동하는 디지털 서비스로 구현하는 실무 중심의 개발 경험을 쌓습니다.",
    image: "/images/project.png",
    glowColor: "rgba(16, 185, 129, 0.25)",
    tag: "팀 프로젝트"
  },
  {
    title: "멘토링",
    englishTitle: "Mentoring Session",
    description: "현업에 종사하고 있는 우수한 선배 라이언 및 실무 전문가들과의 1:1, 그룹 멘토링을 통해 기술적 한계를 극복하고 커리어 로드맵을 설계합니다.",
    image: "/images/mentoring.png",
    glowColor: "rgba(249, 115, 22, 0.25)",
    tag: "현업 멘토링"
  },
  {
    title: "컨퍼런스",
    englishTitle: "Networking & Conference",
    description: "다양한 대학의 멋쟁이사자처럼 단원들과 교류하는 네트워킹 파티, 기술 컨퍼런스, 그리고 대규모 연합 이벤트에 참여하여 시야를 넓힙니다.",
    image: "/images/conference.png",
    glowColor: "rgba(6, 182, 212, 0.25)",
    tag: "네트워킹"
  }
]

export function RoadmapSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number>(0)

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return

      const isScrollableLeft = container.scrollLeft > 0
      const isScrollableRight = container.scrollLeft < (container.scrollWidth - container.clientWidth - 2)

      if ((e.deltaY < 0 && isScrollableLeft) || (e.deltaY > 0 && isScrollableRight)) {
        e.preventDefault()
        container.scrollLeft += e.deltaY * 1.15
      }
    }

    container.addEventListener("wheel", handleWheel, { passive: false })
    return () => {
      container.removeEventListener("wheel", handleWheel)
    }
  }, [])

  return (
    <section className="py-24 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20 animate-reveal">
          <h2 className="text-[28px] sm:text-[42px] font-extrabold text-white tracking-tight leading-tight text-balance">
            1년 동안 우리는
            <br />
            <span className="text-primary font-black">이런 활동</span>을 하고 있어요
          </h2>
        </div>

        {/* ────────── 핵심 활동 아코디언 카드 영역 ────────── */}
        <div className="max-w-6xl mx-auto px-4 mb-24">
          <div className="flex flex-col md:flex-row gap-4 w-full h-auto md:h-[350px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
            {activities.map((act, index) => {
              const isHovered = hoveredIndex === index

              return (
                <div
                  key={act.title}
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] border border-white/10 group ${
                    isHovered 
                      ? "flex-[2.2] h-[220px] md:h-full shadow-[0_0_40px_rgba(255,255,255,0.05)] border-white/20" 
                      : "flex-[0.9] h-[90px] md:h-full opacity-60 scale-[0.98] hover:opacity-85"
                  }`}
                  style={{
                    boxShadow: isHovered ? `0 0 35px ${act.glowColor}` : undefined
                  }}
                >
                  {/* 배경 이미지 */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    style={{ backgroundImage: `url(${act.image})` }}
                  />

                  {/* 그라데이션 오버레이 */}
                  <div className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isHovered 
                      ? "from-black/90 via-black/55 to-black/25" 
                      : "from-black/95 via-black/75 to-black/35"
                  }`} />

                  {/* 테두리 프리미엄 하이라이트 */}
                  <div className={`absolute inset-0 rounded-3xl border border-white/5 pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isHovered ? "border-white/20 ring-1 ring-white/10" : ""
                  }`} />

                  {/* 카드 콘텐츠 */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end z-20 select-none">
  

                    {/* 타이틀 및 영문 서브타이틀 (가로 정렬 고정) */}
                    <div className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${
                      isHovered 
                        ? "translate-y-0" 
                        : "md:absolute md:inset-0 md:flex md:items-center md:justify-center md:p-4"
                    }`}>
                      {/* 메인 제목 (가로 쓰기) */}
                      <h3 className={`font-extrabold text-white transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] leading-none tracking-tight whitespace-nowrap ${
                        isHovered 
                          ? "text-xl sm:text-2xl mb-2" 
                          : "text-base md:text-lg text-center"
                      }`}>
                        {act.title}
                      </h3>
                    </div>

                    {/* 상세 설명 텍스트 */}
                    <p className={`text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isHovered 
                        ? "opacity-100 translate-x-0 max-h-[120px] mt-2 delay-100" 
                        : "opacity-0 translate-x-6 max-h-0 pointer-events-none overflow-hidden"
                    }`}>
                      {act.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* 수평 래퍼 (디자인 시스템 폭 정렬 규격) */}
        <div className="max-w-5xl mx-auto relative px-4">
          
          {/* 단일 한 줄 가로 스크롤 타임라인 컨테이너 - 스크롤바 완전히 숨김 */}
          <div 
            ref={scrollRef}
            className="w-full overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none]"
          >
            {/* 12개 월의 콤팩트한 1440px 가로폭 유지 */}
            <div className="min-w-[1440px] relative px-2">

              {/* Grid 12열: 1월 ~ 12월 */}
              <div className="relative grid grid-cols-12 gap-x-3 gap-y-3.5 pt-4 pb-2">
                
                {/* 가로 타임라인 단일 관통 선 - 축의 높이를 top-[64px]로 고정 */}
                <div className="absolute top-[64px] left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-chart-1 rounded-full">
                  {/* 우측 화살표 머리 */}
                  <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-chart-1" />
                </div>

                {/* 월 라벨 (1월 ~ 12월) 및 타임라인 버블/가이드라인 통합 열 배치 
                    - 수식 계산 없이 격자 셀 안에서 flex-col로 글자와 버블을 묶어 가로 1px 오차도 없이 자석 정렬 수행
                    - 버블 y축 높이는pt-4(16px) + 텍스트(20px) + pb-7(28px) = 정확히 64px 지점에 구슬 꿰듯 안착 */}
                {["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"].map((m) => (
                  <div key={m} className="col-span-1 flex flex-col items-center select-none" style={{ gridRow: 1 }}>
                    {/* 월 텍스트 (타임라인 선보다 안전한 윗 공간 배치) */}
                    <span className="font-bold text-sm text-white/90 pb-7">{m}</span>
                    
                    {/* 타임라인 버블 점 (관통하는 가로 타임라인 선상과 완벽하게 수평/수직 직교 결합) */}
                    <div className="relative z-20 flex justify-center items-center h-0 w-full">
                      {/* 디자인 시스템의 밝은 블루 펄스 버블 */}
                      <div className="size-2.5 rounded-full bg-primary ring-2 ring-primary/20 animate-pulse-glow" />
                      
                      {/* 세로 대시 가이드라인 - 버블 정가운데서 한 치의 비뚤어짐 없이 아래 카드로 곧게 뻗음 */}
                      <div className="absolute top-[5px] left-1/2 -translate-x-1/2 w-px h-[210px] border-l border-dashed border-white/5 pointer-events-none z-10" />
                    </div>
                  </div>
                ))}
                
                {/* ────────── 이벤트 카드 격자 배치 (1월 ~ 12월) ────────── */}

                {/* 1월 - 참여 대학 모집 */}
                <div className="col-span-1 px-0.5" style={{ gridRow: 2, gridColumnStart: 1 }}>
                  <div className="bg-primary/5 border border-primary/15 text-sky-100 rounded-2xl py-2 px-3 hover:border-primary/35 hover:bg-primary/10 transition-all hover:shadow-[0_0_15px_rgba(14,165,233,0.1)] text-center card-interactive font-medium text-[12px] leading-tight">
                    참여 대학 모집
                  </div>
                </div>

                {/* 2월 - 운영진 가입 마감 */}
                <div className="col-span-1 px-0.5" style={{ gridRow: 2, gridColumnStart: 2 }}>
                  <div className="bg-primary/5 border border-primary/15 text-sky-100 rounded-2xl py-2 px-3 hover:border-primary/35 hover:bg-primary/10 transition-all hover:shadow-[0_0_15px_rgba(14,165,233,0.1)] text-center card-interactive font-medium text-[12px] leading-tight">
                    운영진 가입 마감
                  </div>
                </div>
                
                {/* 2월 - 대표 LT */}
                <div className="col-span-1 px-0.5" style={{ gridRow: 3, gridColumnStart: 2 }}>
                  <div className="bg-primary/5 border border-primary/15 text-sky-100 rounded-2xl py-2 px-3 hover:border-primary/35 hover:bg-primary/10 transition-all hover:shadow-[0_0_15px_rgba(14,165,233,0.1)] text-center card-interactive font-medium text-[12px] leading-tight">
                    대표 LT
                  </div>
                </div>

                {/* 3월 ~ 6월 - 1학기 스터디 (가로 4열 스패닝) - Luminous Teal 민트 글래스 */}
                <div className="col-span-4 px-0.5" style={{ gridRow: 2, gridColumnStart: 3, gridColumnEnd: 7 }}>
                  <div className="bg-secondary/5 border border-secondary/15 text-teal-100 rounded-2xl py-2.5 px-4 hover:border-secondary/35 hover:bg-secondary/10 transition-all hover:shadow-[0_0_20px_rgba(20,184,166,0.1)] text-center card-interactive font-bold text-xs tracking-tight flex items-center justify-center min-h-[38px] h-full">
                    1학기 스터디
                  </div>
                </div>

                {/* 3월 - 아기사자 가입 마감 */}
                <div className="col-span-1 px-0.5" style={{ gridRow: 3, gridColumnStart: 3 }}>
                  <div className="bg-primary/5 border border-primary/15 text-sky-100 rounded-2xl py-2 px-3 hover:border-primary/35 hover:bg-primary/10 transition-all hover:shadow-[0_0_15px_rgba(14,165,233,0.1)] text-center card-interactive font-medium text-[12px] leading-tight">
                    아기사자 가입 마감
                  </div>
                </div>

                {/* 3월 - 전체 OT */}
                <div className="col-span-1 px-0.5" style={{ gridRow: 4, gridColumnStart: 3 }}>
                  <div className="bg-primary/5 border border-primary/15 text-sky-100 rounded-2xl py-2 px-3 hover:border-primary/35 hover:bg-primary/10 transition-all hover:shadow-[0_0_15px_rgba(14,165,233,0.1)] text-center card-interactive font-medium text-[12px] leading-tight">
                    전체 OT
                  </div>
                </div>

                {/* 3월 - 교육 자료 지급 */}
                <div className="col-span-1 px-0.5" style={{ gridRow: 5, gridColumnStart: 3 }}>
                  <div className="bg-primary/5 border border-primary/15 text-sky-100 rounded-2xl py-2 px-3 hover:border-primary/35 hover:bg-primary/10 transition-all hover:shadow-[0_0_15px_rgba(14,165,233,0.1)] text-center card-interactive font-medium text-[12px] leading-tight">
                    교육 자료 지급
                  </div>
                </div>

                {/* 5월 - 중앙 아이디어톤 */}
                <div className="col-span-1 px-0.5" style={{ gridRow: 4, gridColumnStart: 5 }}>
                  <div className="bg-primary/5 border border-primary/15 text-sky-100 rounded-2xl py-2 px-3 hover:border-primary/35 hover:bg-primary/10 transition-all hover:shadow-[0_0_15px_rgba(14,165,233,0.1)] text-center card-interactive font-medium text-[12px] leading-tight">
                    중앙 아이디어톤
                  </div>
                </div>

                {/* 7월 ~ 8월 - 중앙 해커톤 (가로 2열 스패닝) - Electric Blue 코발트 글래스 */}
                <div className="col-span-2 px-0.5" style={{ gridRow: 2, gridColumnStart: 7, gridColumnEnd: 9 }}>
                  <div className="bg-[var(--chart-4)]/10 border border-[var(--chart-4)]/15 text-cyan-100 rounded-2xl py-2.5 px-4 hover:border-[var(--chart-4)]/35 hover:bg-[var(--chart-4)]/15 transition-all hover:shadow-[0_0_20px_rgba(0,132,255,0.12)] text-center card-interactive font-bold text-xs tracking-tight flex items-center justify-center min-h-[38px] h-full">
                    중앙 해커톤
                  </div>
                </div>

                {/* 9월 ~ 12월 - 2학기 스터디 (가로 4열 스패닝) - Luminous Teal 민트 글래스 */}
                <div className="col-span-4 px-0.5" style={{ gridRow: 2, gridColumnStart: 9, gridColumnEnd: 13 }}>
                  <div className="bg-secondary/5 border border-secondary/15 text-teal-100 rounded-2xl py-2.5 px-4 hover:border-secondary/35 hover:bg-secondary/10 transition-all hover:shadow-[0_0_20px_rgba(20,184,166,0.1)] text-center card-interactive font-bold text-xs tracking-tight flex items-center justify-center min-h-[38px] h-full">
                    2학기 스터디
                  </div>
                </div>

                {/* 9월 ~ 12월 - 권역별 연합 해커톤 & 기업 연계 해커톤 (가로 4열 스패닝) - Electric Blue 코발트 글래스 */}
                <div className="col-span-4 px-0.5" style={{ gridRow: 3, gridColumnStart: 9, gridColumnEnd: 13 }}>
                  <div className="bg-[var(--chart-4)]/10 border border-[var(--chart-4)]/15 text-cyan-100 rounded-2xl py-2.5 px-4 hover:border-[var(--chart-4)]/35 hover:bg-[var(--chart-4)]/15 transition-all hover:shadow-[0_0_20px_rgba(0,132,255,0.12)] text-center card-interactive font-bold text-xs tracking-tight flex items-center justify-center min-h-[38px] h-full">
                    권역별 연합 해커톤 & 기업 연계 해커톤
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
