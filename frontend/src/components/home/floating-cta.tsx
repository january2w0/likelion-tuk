"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // 히어로 섹션 타이핑 애니메이션(1.8초)이 끝나는 즉시 버튼이 스르륵 솟아오르게 합니다.
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 2200)

    const handleScroll = () => {
      // 다양한 브라우저 환경 및 스크롤 구조에서 안정적으로 스크롤 높이를 감지합니다.
      const scrollTop =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop

      // 타이핑이 끝나기 전이라도 스크롤이 시작되면 사용자 경험을 위해 즉시 노출시킵니다.
      if (scrollTop > 0) {
        setIsVisible(true)
      }
    }

    // 디바이스 스크롤 리스너 마운트 (성능 최적화를 위해 passive 옵션 추가)
    window.addEventListener("scroll", handleScroll, { passive: true })
    // 컴포넌트 마운트 시 초기값 확인
    handleScroll()

    return () => {
      clearTimeout(timer)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div
      className={cn(
        "fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 transform",
        isVisible
          ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
          : "translate-y-24 opacity-0 scale-90 pointer-events-none"
      )}
      style={{
        // 탄력적인 감속 곡선을 인라인 큐빅 베지어로 정교화
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
      }}
    >
      <Button
        asChild
        size="lg"
        className="bg-premium-mesh text-slate-900 font-semibold rounded-xl border border-white/30 relative overflow-hidden transition-all duration-500 hover:brightness-110 hover:-translate-y-1 hover:shadow-[0_0_24px_oklch(0.88_0.07_205/0.4),0_0_40px_oklch(0.78_0.23_220/0.2)] hover:border-white/50 group"
      >
        <Link href="/apply" className="flex items-center gap-1.5">
          {/* 생동감을 더하는 동적 빛 반사(Sweep) 효과 - 끊김 없는 자연스러운 루프 */}
          <div className="absolute inset-0 w-[150%] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 group-hover:animate-[shimmer-slide_2.5s_linear_infinite] pointer-events-none mix-blend-overlay" />
          
          <span className="relative z-10">지원하기</span>
          <ArrowRight data-icon="inline-end" className="size-4 shrink-0 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Button>
    </div>
  )
}
