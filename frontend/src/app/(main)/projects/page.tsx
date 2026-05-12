"use client"

import { useState } from "react"
import { ExternalLink, CodeXml as Github, Filter, FolderOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty"

const cohorts = ["전체", "12기", "11기", "10기"]

const projects = [
  {
    id: 1,
    title: "StudyMate",
    description: "AI 기반 학습 관리 플랫폼으로 개인화된 학습 경험을 제공합니다. 사용자의 학습 패턴을 분석하여 최적의 학습 계획을 추천합니다.",
    tags: ["React", "Node.js", "OpenAI", "MongoDB"],
    cohort: "12기",
    team: ["김철수", "이영희", "박지민"],
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    title: "CampusEats",
    description: "대학교 주변 맛집 추천 및 공동 배달 매칭 서비스입니다. 학생들이 배달비를 절약하면서 다양한 음식을 즐길 수 있습니다.",
    tags: ["Next.js", "Supabase", "Kakao API"],
    cohort: "12기",
    team: ["정민수", "한소희"],
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "ResumeBot",
    description: "취업 준비생을 위한 AI 이력서 첨삭 및 면접 연습 서비스입니다. GPT-4를 활용하여 맞춤형 피드백을 제공합니다.",
    tags: ["Vue.js", "FastAPI", "GPT-4", "PostgreSQL"],
    cohort: "11기",
    team: ["최준혁", "김나연", "이서준"],
    github: "#",
    demo: "#",
  },
  {
    id: 4,
    title: "GreenStep",
    description: "일상 속 탄소 발자국을 추적하고 친환경 습관을 만드는 앱입니다. 게이미피케이션을 통해 지속 가능한 생활을 유도합니다.",
    tags: ["Flutter", "Firebase", "Charts"],
    cohort: "11기",
    team: ["박서연", "김도윤"],
    github: "#",
    demo: "#",
  },
  {
    id: 5,
    title: "BookBridge",
    description: "중고 전공서적 거래 플랫폼입니다. 학교 인증을 통해 안전한 거래 환경을 제공하고, 직거래 장소를 추천합니다.",
    tags: ["React Native", "Express", "MySQL"],
    cohort: "11기",
    team: ["이하늘", "정우진", "김지우"],
    github: "#",
    demo: "#",
  },
  {
    id: 6,
    title: "MentorMatch",
    description: "선후배 멘토링 매칭 서비스입니다. 관심 분야와 경력을 기반으로 최적의 멘토를 추천해드립니다.",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    cohort: "10기",
    team: ["송민재", "윤서아"],
    github: "#",
    demo: "#",
  },
  {
    id: 7,
    title: "ClassNote",
    description: "강의 녹음을 자동으로 텍스트로 변환하고 요약해주는 서비스입니다. 학습 효율을 극대화합니다.",
    tags: ["React", "Python", "Whisper AI"],
    cohort: "10기",
    team: ["장현우", "김예진", "이준서"],
    github: "#",
    demo: "#",
  },
  {
    id: 8,
    title: "RoomieFind",
    description: "대학생 룸메이트 매칭 서비스입니다. 생활 패턴, 취미, 성격을 분석하여 최적의 룸메이트를 찾아드립니다.",
    tags: ["Vue.js", "Node.js", "MongoDB"],
    cohort: "10기",
    team: ["오승현", "백지원"],
    github: "#",
    demo: "#",
  },
]

export default function ProjectsPage() {
  const [selectedCohort, setSelectedCohort] = useState("전체")

  const filteredProjects =
    selectedCohort === "전체"
      ? projects
      : projects.filter((p) => p.cohort === selectedCohort)

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="gradient-text">프로젝트</span> 아카이브
          </h1>
          <p className="text-muted-foreground text-lg">
            멋쟁이사자처럼 한국공학대학교에서 탄생한 프로젝트들을 만나보세요
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          <Filter className="size-4 text-muted-foreground mr-2" />
          {cohorts.map((cohort) => (
            <Button
              key={cohort}
              variant={selectedCohort === cohort ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCohort(cohort)}
              className={cn(
                selectedCohort === cohort
                  ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground"
                  : "glass"
              )}
            >
              {cohort}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl glass overflow-hidden hover:glow-orange transition-all duration-300"
            >
              {/* Image Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-bold text-muted-foreground/30">
                    {project.title[0]}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
                    {project.cohort}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h2>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="rounded-full">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Team */}
                <div className="text-xs text-muted-foreground mb-4">
                  팀원: {project.team.join(", ")}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="size-4" />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-secondary transition-colors"
                  >
                    <ExternalLink className="size-4" />
                    Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon"><FolderOpen /></EmptyMedia>
              <EmptyTitle>프로젝트가 없습니다</EmptyTitle>
              <EmptyDescription>해당 기수의 프로젝트가 없습니다.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </div>
  )
}
