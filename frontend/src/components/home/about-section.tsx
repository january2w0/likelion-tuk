"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const accordionItems = [
  {
    title: "국내 최대 규모 IT 창업 동아리에서 경험하는, 초대형 해커톤",
    highlight: "초대형 해커톤",
    description:
      "전국의 수많은 아기사자들이 한자리에 모여 2박 3일 동안 쉼 없이 밤을 지새우며 자신만의 참신한 아이디어를 현실로 구현해내는 멋쟁이사자처럼만의 독보적인 축제입니다.",
    image: "/massive_hackathon.png",
  },
  {
    title: "세계를 잇는, 멋대 글로벌 네트워크",
    highlight: "멋대 글로벌 네트워크",
    description:
      "국내를 넘어 전 세계 유수 대학들의 아기사자들과 연대하고 교류하며 시야를 글로벌하게 확장합니다. 다채로운 인재들과의 장벽 없는 연합 프로젝트를 경험해 보세요.",
    image: "/global_network.png",
  },
  {
    title: "연합 행사로 더 넓은 네트워킹, 더 큰 성장까지",
    highlight: "연합 행사",
    description:
      "멋쟁이사자처럼 대학 내 여러 대학이 모여 함께하는 연합 해커톤과 네트워킹. 다른 시선과 협업 속에서, 새로운 도전과 깊은 성장을 경험하세요.",
    image: "/hackathon_event.png",
  },
];

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(2); // 이미지 예시가 3번째 탭이므로 기본값을 2(3번째)로 설정

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements 롤백 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* 타이틀 */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-[28px] sm:text-[42px] font-extrabold text-white tracking-tight leading-tight text-balance">
            <span className="text-primary font-black">멋쟁이사자처럼 대학</span>
            이란
            <br />
            무엇인가요?
          </h2>
        </div>

        {/* 2단 그리드 레이아웃 (좌우 교체 완료) */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* 좌측: 탭 매칭 비주얼 이미지 카드 */}
          <div className="relative aspect-[4/3] sm:aspect-[1.4/1] w-full rounded-3xl overflow-hidden elevation-3 bg-card/40 border border-white/10 backdrop-blur-md group">
            {/* 노이즈 및 비주얼 필터 */}
            <div className="absolute inset-0 bg-noise-overlay opacity-[0.03] z-10 pointer-events-none" />

            {/* 앰비언트 글로우 */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />

            {/* 이미지 레이어 스택 (Fade Transition) */}
            {accordionItems.map((item, idx) => {
              const isActive = activeIndex === idx;

              return (
                <div
                  key={idx}
                  className={cn(
                    "absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform",
                    isActive
                      ? "opacity-100 scale-100 z-0 pointer-events-auto"
                      : "opacity-0 scale-95 -z-10 pointer-events-none",
                  )}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-w-768px) 100vw, 50vw"
                    priority={idx === 2}
                    className="object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-105"
                  />
                </div>
              );
            })}
          </div>

          {/* 우측: 인터랙티브 세로 탭 (아코디언 형태) */}
          <div className="space-y-6">
            {accordionItems.map((item, idx) => {
              const isActive = activeIndex === idx;

              // 텍스트 강조 처리 (highlight 부분을 주황색/브랜드 컬러로 변경)
              const parts = item.title.split(item.highlight);

              return (
                <div
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className="group cursor-pointer select-none"
                >
                  <div
                    className={cn(
                      "pl-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isActive
                        ? "border-l-4 border-primary"
                        : "border-l-2 border-white/10 hover:border-white/30",
                    )}
                  >
                    {/* 타이틀 */}
                    <h3
                      className={cn(
                        "text-lg sm:text-xl font-bold tracking-tight transition-colors duration-300 mb-2.5",
                        isActive
                          ? "text-white"
                          : "text-muted-foreground group-hover:text-foreground/80",
                      )}
                    >
                      {parts.length > 1 ? (
                        <>
                          {parts[0]}
                          <span
                            className={cn(
                              isActive
                                ? "text-primary"
                                : "text-muted-foreground/80",
                            )}
                          >
                            {item.highlight}
                          </span>
                          {parts[1]}
                        </>
                      ) : (
                        item.title
                      )}
                    </h3>

                    {/* 아코디언 설명 부분 */}
                    <div
                      className={cn(
                        "grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden",
                        isActive
                          ? "grid-rows-[1fr] opacity-100 mt-2"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-pretty">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
