import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import { SectionHeader } from "../_components/section-header"
import { SpecimenFrame } from "../_components/specimen-frame"

const avatars = [
  { initials: "LT", label: "브랜드", tone: "bg-primary text-primary-foreground", dot: "bg-primary" },
  { initials: "FE", label: "프론트엔드", tone: "bg-secondary text-secondary-foreground", dot: "bg-secondary" },
  { initials: "BE", label: "백엔드", tone: "bg-chart-4 text-white", dot: "bg-chart-4" },
] as const

export function AvatarSpecimen() {
  return (
    <section>
      <SectionHeader title="Avatar" id="avatar" index="13" eyebrow="primitive" />
      <SpecimenFrame title="아바타 스택" description="fallback 이니셜, 트랙 점, 테두리 링, 겹침 표현을 하나의 작은 identity 체계로 맞춥니다.">
        <div className="grid gap-4 md:grid-cols-[1fr_0.95fr]">
          <div className="rounded-lg border-0 bg-background/35 p-4 elevation-1">
            <div className="flex flex-wrap items-center gap-5" role="list" aria-label="트랙별 아바타 예시">
              {avatars.map((avatar) => (
                <div key={avatar.initials} className="grid justify-items-center gap-2" role="listitem">
                  <div className="relative">
                    <Avatar className="avatar-interactive size-12 border border-border bg-card" aria-label={`${avatar.label} 아바타`}>
                      <AvatarFallback className={`${avatar.tone} font-mono text-sm font-semibold`}>
                        {avatar.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className={`absolute right-0 bottom-0 size-2.5 rounded-full border border-background ${avatar.dot}`} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">{avatar.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border-0 bg-muted/25 p-4 elevation-1">
            <div className="flex items-end justify-between gap-4">
              <div className="flex" role="img" aria-label="기획, 디자인, 프론트엔드, 백엔드 팀원 4명">
                {["P", "D", "F", "B"].map((name, index) => (
                  <Avatar key={name} aria-hidden="true" className="size-10 border-2 border-background bg-card shadow-sm" style={{ marginLeft: index === 0 ? 0 : "-0.72rem" }}>
                    <AvatarFallback className="bg-secondary font-mono text-xs font-semibold text-secondary-foreground">
                      {name}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div className="flex items-end gap-2">
                <Avatar className="size-8 border border-border bg-card">
                  <AvatarFallback className="bg-muted font-mono text-[10px] text-muted-foreground">S</AvatarFallback>
                </Avatar>
                <Avatar className="size-10 border border-border bg-card">
                  <AvatarFallback className="bg-muted font-mono text-xs text-muted-foreground">M</AvatarFallback>
                </Avatar>
                <Avatar className="size-12 border border-border bg-card">
                  <AvatarFallback className="bg-muted font-mono text-sm text-muted-foreground">L</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </div>
      </SpecimenFrame>
    </section>
  )
}
