import { Code2, Lightbulb, Rocket, Users } from "lucide-react"

const features = [
  {
    icon: Lightbulb,
    title: "아이디어",
    description: "문제를 정의하고 창의적인 솔루션을 기획합니다",
  },
  {
    icon: Code2,
    title: "개발",
    description: "프론트엔드와 백엔드 기술을 배우고 적용합니다",
  },
  {
    icon: Users,
    title: "협업",
    description: "다양한 트랙의 팀원들과 함께 프로젝트를 완성합니다",
  },
  {
    icon: Rocket,
    title: "런칭",
    description: "실제 서비스를 세상에 선보이고 피드백을 받습니다",
  },
]

export function AboutSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            <span className="gradient-text">멋쟁이사자처럼</span>이란?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            멋쟁이사자처럼은 국내 최대 규모의 IT 창업 동아리입니다.
            &quot;내 아이디어를 내 손으로 실현한다&quot;는 모토 아래,
            비전공자도 개발을 배워 자신만의 서비스를 만들 수 있도록 돕습니다.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl glass hover:glow-orange transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="size-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Vision Statement */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="relative p-8 sm:p-12 rounded-3xl glass gradient-border overflow-hidden">
            <div className="absolute top-0 right-0 size-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <blockquote className="text-xl sm:text-2xl font-medium text-center leading-relaxed">
                &quot;한국공학대학교에서 기술과 창업 정신을 함께 키워나가는
                <span className="gradient-text"> 미래의 메이커</span>를 양성합니다&quot;
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
