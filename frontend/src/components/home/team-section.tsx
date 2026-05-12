import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const teamMembers = [
  {
    name: "김대표",
    role: "대표",
    cohort: "12기",
    message: "함께 성장하는 한 해가 되길 바랍니다!",
    avatar: "KD",
  },
  {
    name: "이부대표",
    role: "부대표",
    cohort: "12기",
    message: "도전을 두려워하지 마세요. 우리가 함께합니다.",
    avatar: "LB",
  },
  {
    name: "박운영",
    role: "운영팀장",
    cohort: "12기",
    message: "최고의 환경에서 배움을 얻어가세요!",
    avatar: "PU",
  },
  {
    name: "최프론트",
    role: "프론트엔드 리드",
    cohort: "11기",
    message: "React로 세상을 바꿔봐요.",
    avatar: "CF",
  },
  {
    name: "정백엔드",
    role: "백엔드 리드",
    cohort: "11기",
    message: "탄탄한 서버가 좋은 서비스를 만듭니다.",
    avatar: "JB",
  },
  {
    name: "한디자인",
    role: "디자인 리드",
    cohort: "11기",
    message: "사용자 중심의 디자인을 추구합니다.",
    avatar: "HD",
  },
]

export function TeamSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            <span className="gradient-text">운영진</span> 소개
          </h2>
          <p className="text-muted-foreground text-lg">
            여러분의 성장을 함께 이끌어갈 운영진입니다
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="group p-6 rounded-2xl glass hover:glow-orange transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <Avatar className="size-14 border-2 border-border group-hover:border-primary transition-colors">
                  <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-foreground font-semibold">
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{member.name}</h3>
                    <Badge variant="outline" className="rounded-full">
                      {member.cohort}
                    </Badge>
                  </div>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    &quot;{member.message}&quot;
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
