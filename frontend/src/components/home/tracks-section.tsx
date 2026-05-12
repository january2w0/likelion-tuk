import { Palette, Code, Database, ArrowRight } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const tracks = [
  {
    id: "design",
    title: "기획/디자인",
    subtitle: "PM & Design Track",
    icon: Palette,
    description:
      "사용자 경험을 설계하고 아름다운 인터페이스를 만듭니다. 서비스의 방향성을 결정하고 팀을 이끄는 역할을 합니다.",
    skills: ["Figma", "User Research", "Prototyping", "UI/UX Design"],
    gradient: "from-track-design to-track-design-end",
  },
  {
    id: "frontend",
    title: "프론트엔드",
    subtitle: "Frontend Track",
    icon: Code,
    description:
      "사용자가 직접 마주하는 화면을 개발합니다. 웹과 앱의 인터페이스를 구현하고 최적의 사용자 경험을 제공합니다.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    gradient: "from-primary to-track-frontend-end",
  },
  {
    id: "backend",
    title: "백엔드",
    subtitle: "Backend Track",
    icon: Database,
    description:
      "서비스의 핵심 로직과 데이터를 다룹니다. API를 설계하고 서버를 구축하여 안정적인 서비스 운영을 담당합니다.",
    skills: ["Node.js", "Python", "Database", "AWS"],
    gradient: "from-secondary to-track-backend-end",
  },
]

export function TracksSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            학습 <span className="gradient-text">트랙</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            관심 분야에 맞는 트랙을 선택하여 전문성을 키워보세요
          </p>
        </div>

        {/* Tracks Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tracks.map((track) => (
            <div
              key={track.id}
              className="group relative rounded-3xl glass overflow-hidden hover:glow-orange transition-all duration-500"
            >
              {/* Gradient Top Bar */}
              <div className={cn("h-1 bg-gradient-to-r", track.gradient)} />

              <div className="p-8">
                {/* Icon */}
                <div
                  className={cn(
                    "size-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 group-hover:scale-110 transition-transform",
                    track.gradient
                  )}
                >
                  <track.icon className="size-7 text-white" />
                </div>

                {/* Title */}
                <div className="mb-4">
                  <h3 className="font-bold text-xl mb-1">{track.title}</h3>
                  <span className="text-muted-foreground text-sm">
                    {track.subtitle}
                  </span>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {track.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {track.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="rounded-full">
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Link */}
                <Button asChild variant="ghost" size="sm" className="group/btn p-0 h-auto">
                  <Link href={`/docs/${track.id}`}>
                    커리큘럼 보기
                    <ArrowRight
                      data-icon="inline-end"
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
