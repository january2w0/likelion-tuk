"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export function HeroSection() {
  const [typedText, setTypedText] = useState("")
  const fullText = "우리의 코드가 답이 되는 순간"

  useEffect(() => {
    let index = 0

    const interval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.substring(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 110) // 110ms 리듬의 스무스한 타자기 연출

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-black tracking-tighter leading-none text-white animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100 text-balance flex flex-col items-center justify-center gap-4">
            {/* 1단: 고정 메인 문구 */}
            <span className="block font-black leading-none">
              상상을 현실로 구현하여
            </span>
            
            {/* 2단: 문구 수직 한가운데 배치된 멋사 브랜드 텍스트 */}
            <span className="flex items-center justify-center gap-2 text-lg sm:text-xl md:text-2xl font-extrabold text-primary font-sans tracking-wide uppercase leading-normal">
              <span>멋쟁이사자처럼</span>
              <Image
                src="/likelion_logo1.png"
                alt="멋쟁이사자처럼 로고"
                width={28}
                height={28}
                className="inline-block object-contain size-6 sm:size-7"
              />
              <span>한국공학대학교</span>
            </span>

            {/* 3단: 타이핑 애니메이션 그라데이션 문구 (줄바꿈 없이 한 줄로 유지되도록 튜닝) */}
            <span className="gradient-text block relative min-h-[1.2em] whitespace-normal sm:whitespace-nowrap leading-none">
              {typedText}
              <span className="animate-pulse ml-1 text-primary font-light">|</span>
            </span>
          </h1>
        </div>
      </div>
    </section>
  )
}
