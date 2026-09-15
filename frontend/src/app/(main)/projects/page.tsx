import type { Metadata } from "next"

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import type { NotionProject } from "@/lib/notion"
import { getCachedProjects } from "@/lib/notion-cache"

import { ProjectsClient } from "./projects-client"

export const metadata: Metadata = {
  title: "프로젝트 | LIKELION TUK",
  description: "멋쟁이사자처럼 한국공학대학교 구성원들이 만든 프로젝트와 개발 기록을 살펴보세요.",
  alternates: { canonical: "/projects" },
}

export default async function ProjectsPage() {
  let projects: NotionProject[] = []

  try {
    projects = await getCachedProjects()
  } catch (error) {
    console.error("[projects]", error)
  }

  if (projects.length) {
    return (
      <ProjectsClient
        projects={projects.map(({ id, title, description, year, image }) => ({
          id, title, description, year, image,
        }))}
      />
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-[var(--sys-gutter)] py-28 text-foreground">
      <Empty className="max-w-lg border border-border bg-muted">
        <EmptyHeader>
          <EmptyTitle>프로젝트를 불러오지 못했습니다</EmptyTitle>
          <EmptyDescription>
            Notion 연결과 프로젝트 DB 접근 권한을 확인해 주세요.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}
