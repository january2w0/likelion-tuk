import { Code2, Quote, Server, Sparkles } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { SectionHeader } from "../_components/section-header";
import { SpecimenFrame } from "../_components/specimen-frame";

const members = [
  {
    name: "김프론트",
    role: "Frontend Lead",
    cohort: "13기",
    avatar: "KF",
    message: "사용자가 빠르게 이해하는 화면 구조와 인터랙션 품질을 책임집니다.",
    colorClass: "border-primary/50 text-primary",
    dotClass: "bg-primary",
    icon: Code2,
  },
  {
    name: "이백엔드",
    role: "Backend Lead",
    cohort: "13기",
    avatar: "LB",
    message: "안정적인 API와 데이터 흐름으로 프로젝트의 운영 기반을 만듭니다.",
    colorClass: "border-secondary/50 text-secondary",
    dotClass: "bg-secondary",
    icon: Server,
  },
  {
    name: "박디자인",
    role: "Product Designer",
    cohort: "13기",
    avatar: "PD",
    message: "문제 정의부터 화면 경험까지 팀의 의사결정 품질을 높입니다.",
    colorClass: "border-track-design/50 text-track-design",
    dotClass: "bg-track-design",
    icon: Sparkles,
  },
];

export function MemberCardSpecimen() {
  return (
    <section>
      <SectionHeader
        title="Member Card Pattern"
        id="member-card"
        index="L-05"
        eyebrow="candidate"
      />
      <SpecimenFrame
        title="MemberCard"
        description="운영진, 팀원, 작성자 정보를 보여주는 프로필 카드입니다. avatar, cohort badge, role eyebrow, quote body를 고정합니다."
        tokens={["AvatarFallback", "Badge", ".glass-interactive"]}
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {members.map((member) => {
            const Icon = member.icon;
            return (
              <article
                key={member.name}
                className="group ds-surface relative rounded-2xl p-6 backdrop-blur-xl elevation-1 card-interactive glass-interactive"
              >
                <div
                  className={cn(
                    "absolute inset-x-5 top-0 h-px opacity-70",
                    member.dotClass,
                  )}
                />
                <div className="relative z-10 flex h-full items-start gap-5">
                  <div className="relative shrink-0">
                    <div
                      className={cn(
                        "size-14 rounded-full border bg-white/[0.02] p-[1px] transition-transform duration-300 group-hover:scale-105",
                        member.colorClass,
                      )}
                    >
                      <Avatar className="size-full rounded-full border-none">
                        <AvatarFallback className="bg-[#090a0f] font-mono text-sm font-bold text-white">
                          <span className="text-white/90">{member.avatar}</span>
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <span
                      className={cn(
                        "absolute right-0 bottom-0 size-2.5 rounded-full border border-[#090a0f] shadow-sm",
                        member.dotClass,
                      )}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <h3 className="font-bold text-white transition-colors group-hover:text-primary">
                        {member.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className="rounded-full border-white/5 bg-white/[0.02] px-2 py-0.5 font-mono text-[9px] font-semibold text-muted-foreground/60"
                      >
                        {member.cohort}
                      </Badge>
                    </div>
                    <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/[0.055] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-primary">
                      <Icon className="size-3" />
                      {member.role}
                    </div>
                    <div className="ds-inset-panel rounded-xl border border-white/[0.055] px-3 py-2.5">
                      <Quote className="mb-1.5 size-3.5 text-muted-foreground/45" />
                      <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
                        {member.message}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </SpecimenFrame>
    </section>
  );
}
