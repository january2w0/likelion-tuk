"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { FolderOpen } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty"
import { projects, cohorts } from "@/lib/projects-data"

export default function ProjectsPage() {
  const [selectedCohort, setSelectedCohort] = useState("전체")

  const filteredProjects =
    selectedCohort === "전체"
      ? projects
      : projects.filter((p) => p.cohort === selectedCohort)

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#08090d] relative overflow-hidden">

      {/* 앰비언트 글로우 데코레이터 */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-secondary/[0.02] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <header className="max-w-3xl mx-auto text-center mb-12 animate-reveal">
          <h1 className="text-4xl sm:text-5xl font-bold mb-5 tracking-tight text-white">
            <span className="gradient-text">프로젝트</span> 갤러리
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed text-pretty">
            멋쟁이사자처럼 한국공학대학교 부원들이 끝없는 고민과 협업 끝에 탄생시킨 열정의 결실들을 감상하세요.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {cohorts.map((cohort) => (
            <Button
              key={cohort}
              type="button"
              variant={selectedCohort === cohort ? "path" : "path-secondary"}
              size="path-sm"
              className={selectedCohort === cohort ? undefined : "text-muted-foreground hover:text-foreground"}
              onClick={() => setSelectedCohort(cohort)}
            >
              {cohort}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group block rounded-2xl elevation-2 bg-card/50 border border-white/5 backdrop-blur-md hover:border-white/15 card-interactive transition-[transform,background-color,border-color,box-shadow] duration-[var(--sys-motion-state)] ease-[var(--sys-ease-standard)] relative overflow-hidden cursor-pointer motion-reduce:transform-none"
            >
              {/* Image Decorator - Premium Mesh & Wave aspect-video */}
              <div className="aspect-video bg-gradient-to-br from-muted/20 to-muted/5 relative overflow-hidden border-b border-white/5">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} 프로젝트 화면`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[var(--sys-motion-layout)] ease-[var(--sys-ease-standard)] group-hover:scale-105 motion-reduce:transform-none"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-premium-mesh opacity-85 group-hover:scale-105 transition-transform duration-[var(--sys-motion-layout)] ease-[var(--sys-ease-standard)] motion-reduce:transform-none" />
                    <div className="absolute inset-0 bg-noise-overlay opacity-[0.05]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-7xl font-extrabold text-slate-900/10 tracking-tighter select-none font-mono">
                        {project.title}
                      </span>
                    </div>
                  </>
                )}
                
                {/* 타이틀 텍스트 미러 오버레이 */}
                <div className="absolute bottom-3 left-4">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-slate-800 bg-white/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    {project.title.toUpperCase()}
                  </span>
                </div>

                <div className="absolute top-4 right-4">
                  <Badge className="bg-slate-900/70 border border-white/20 text-white backdrop-blur-sm font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {project.cohort}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="font-bold text-xl mb-2.5 group-hover:text-primary transition-colors text-white tracking-tight">
                  {project.title}
                </h2>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3 text-pretty">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="rounded-full text-[10px] border-white/10 text-muted-foreground bg-white/5 font-mono">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Team */}
                <div className="text-xs text-muted-foreground/80 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
                  팀원: <span className="font-medium text-foreground">{project.team.join(", ")}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="max-w-md mx-auto mt-12 animate-reveal">
            <Empty className="bg-card/50 border border-white/5 backdrop-blur-md rounded-2xl p-8 elevation-1">
              <EmptyHeader>
                <EmptyMedia variant="icon" className="text-muted-foreground/60"><FolderOpen className="size-8" /></EmptyMedia>
                <EmptyTitle className="text-white font-bold">프로젝트가 없습니다</EmptyTitle>
                <EmptyDescription className="text-muted-foreground">해당 기수의 프로젝트가 등록 대기 중입니다.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          </div>
        )}
      </div>
    </div>
  )
}

