import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const featuredProjects = [
  {
    title: "StudyMate",
    description: "AI 기반 학습 관리 플랫폼으로 개인화된 학습 경험을 제공합니다",
    image: "/projects/studymate.jpg",
    tags: ["React", "Node.js", "OpenAI"],
    cohort: "12기",
    link: "#",
  },
  {
    title: "CampusEats",
    description: "대학교 주변 맛집 추천 및 공동 배달 매칭 서비스",
    image: "/projects/campuseats.jpg",
    tags: ["Next.js", "Supabase", "Kakao API"],
    cohort: "12기",
    link: "#",
  },
  {
    title: "ResumeBot",
    description: "취업 준비생을 위한 AI 이력서 첨삭 및 면접 연습 서비스",
    image: "/projects/resumebot.jpg",
    tags: ["Vue.js", "FastAPI", "GPT-4"],
    cohort: "11기",
    link: "#",
  },
  {
    title: "GreenStep",
    description: "일상 속 탄소 발자국을 추적하고 친환경 습관을 만드는 앱",
    image: "/projects/greenstep.jpg",
    tags: ["Flutter", "Firebase", "Charts"],
    cohort: "11기",
    link: "#",
  },
]

export function ProjectsPreviewSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/50 via-transparent to-card/50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              대표 <span className="gradient-text">프로젝트</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              아기사자들이 만든 실제 서비스들을 만나보세요
            </p>
          </div>
          <Button asChild variant="ghost" className="group">
            <Link href="/projects">
              전체 보기
              <ArrowRight
                data-icon="inline-end"
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="group relative rounded-2xl glass overflow-hidden hover:glow-orange transition-all duration-300"
            >
              {/* Image Placeholder */}
              <div className="aspect-[4/3] bg-gradient-to-br from-muted to-muted/50 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50">
                  <span className="text-4xl font-bold">{project.title[0]}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {project.cohort}
                  </Badge>
                  <a
                    href={project.link}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`${project.title} 바로가기`}
                  >
                    <ExternalLink className="size-4" />
                  </a>
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="rounded-full">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
