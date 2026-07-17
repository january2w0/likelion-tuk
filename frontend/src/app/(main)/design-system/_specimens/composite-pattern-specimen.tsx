import { ArrowRight, Globe, Palette, Server } from "lucide-react"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const tracks = [
  { title: "프론트엔드", icon: Globe, desc: "React, Next.js, 인터랙션 중심 화면 구현", gradient: "from-primary to-track-frontend-end" },
  { title: "백엔드", icon: Server, desc: "API, DB, 인증, 운영 가능한 서버 설계", gradient: "from-secondary to-track-backend-end" },
  { title: "기획/디자인", icon: Palette, desc: "사용자 문제 정의와 서비스 경험 설계", gradient: "from-track-design to-track-design-end" },
]

export function CompositePatternSpecimen() {
  return (
    <section>
      <SectionHeader title="Composite Patterns" id="composite" index="L-11" eyebrow="lab" />
      <div className="grid gap-6 lg:grid-cols-3">
        {tracks.map((track) => {
          const Icon = track.icon
          return (
            <SpecimenFrame key={track.title} title={track.title} description={track.desc} tokens={["TrackCard", track.gradient]}>
              <div className="group flex h-full flex-col">
                <div className="relative mb-5 aspect-square overflow-hidden rounded-2xl border border-white/5 bg-[#0a0b10] elevation-1">
                  <div className={`absolute inset-0 bg-gradient-to-br ${track.gradient} opacity-[0.16] transition-opacity duration-[var(--duration-normal)] group-hover:opacity-[0.24]`} />
                  <div className="absolute inset-0 bg-noise-overlay opacity-[0.04]" />
                  <div className="relative z-10 flex size-full items-center justify-center">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md">
                      <Icon className="size-10 text-white" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col">
                  <h3 className="text-xl font-bold text-white group-hover:text-primary">{track.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{track.desc}</p>
                  <a href="#" className="link-animated mt-5 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-white hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50">
                    커리큘럼 보기
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>
            </SpecimenFrame>
          )
        })}
      </div>
    </section>
  )
}
