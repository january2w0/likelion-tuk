import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  GitFork,
  Layers3,
  UsersRound,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { TextLink } from "@/components/ui/text-link"
import { extractMarkdownHeadings } from "@/components/wiki/markdown-blocks"
import { WikiContent } from "@/components/wiki/wiki-content"
import { getCachedProjectById, getCachedProjects } from "@/lib/notion-cache"
import { cn } from "@/lib/utils"
import docsStyles from "../../docs/docs.module.css"
import { ProjectGallery } from "./project-gallery"
import { ProjectToc } from "./project-toc"
import styles from "./page.module.css"

const PROJECT_DETAIL_SCHEMA_VERSION = "project-detail-v10"

export async function generateStaticParams() {
  try {
    return (await getCachedProjects()).slice(0, 1).map((project) => ({ id: project.id }))
  } catch (error) {
    console.error("[projects/generateStaticParams]", error)
    return []
  }
}

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params
  const project = await getCachedProjectById(id, PROJECT_DETAIL_SCHEMA_VERSION)

  if (!project) {
    return { title: "프로젝트 | LIKELION TUK", robots: { index: false } }
  }

  return {
    title: `${project.title} | LIKELION TUK`,
    description: project.description,
    alternates: { canonical: `/projects/${encodeURIComponent(id)}` },
  }
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params
  const project = await getCachedProjectById(id, PROJECT_DETAIL_SCHEMA_VERSION)

  if (!project) {
    return (
      <div
        data-surface="stage"
        className="flex min-h-screen items-center justify-center bg-background px-[var(--sys-gutter)] py-28 text-foreground"
      >
        <Empty className="max-w-lg border border-border bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon" tone="neutral">
              <BookOpen aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>프로젝트를 찾을 수 없습니다</EmptyTitle>
            <EmptyDescription>
              존재하지 않거나 공개되지 않은 프로젝트입니다.
            </EmptyDescription>
          </EmptyHeader>
          <TextLink href="/projects">
            <ArrowLeft aria-hidden="true" />
            목록으로 돌아가기
          </TextLink>
        </Empty>
      </div>
    )
  }

  const projectImages = project.images?.length
    ? project.images
    : project.image
      ? [project.image]
      : []
  const headings = extractMarkdownHeadings(project.markdown).map((heading) => ({
    id: headingId(heading.title),
    label: heading.title,
    level: heading.level,
  }))

  return (
    <div
      data-surface="stage"
      className={styles.page}
    >
      <div className={styles.shell}>
        <TextLink href="/projects" emphasis="muted" className={styles.backLink}>
          <ArrowLeft aria-hidden="true" />
          프로젝트 갤러리
        </TextLink>

        <section className={styles.projectLayout}>
          <aside className={styles.infoRail}>
            <div className={styles.infoCard}>
              <h1 className={styles.projectTitle}>{project.title}</h1>

              <section className={styles.infoSection} aria-label="프로젝트 정보">
                <dl className={styles.infoList}>
                  <div>
                    <dt><UsersRound aria-hidden="true" /><span>팀명</span></dt>
                    <dd>{project.teamName || "미기재"}</dd>
                  </div>
                  <div>
                    <dt><BookOpen aria-hidden="true" /><span>운영 회차</span></dt>
                    <dd>{project.cycle || project.year || "미기재"}</dd>
                  </div>
                  <div>
                    <dt><Layers3 aria-hidden="true" /><span>프로젝트 유형</span></dt>
                    <dd>{project.projectType || "미기재"}</dd>
                  </div>
                </dl>

                {project.tags.length > 0 && (
                  <ul className={styles.titleTags} aria-label="사용 기술">
                    {project.tags.slice(0, 5).map((tag) => (
                      <li key={tag}><Badge variant="secondary">{tag}</Badge></li>
                    ))}
                  </ul>
                )}
              </section>

              <div className={styles.railActions} aria-label="프로젝트 링크">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "outline" }), "w-full")}
                  >
                    GitHub
                    <GitFork data-icon="inline-end" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      styles.disabledOutlineLink,
                      "w-full",
                    )}
                  >
                    GitHub
                    <GitFork data-icon="inline-end" aria-hidden="true" />
                  </span>
                )}

                {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonVariants(), "w-full")}
                    >
                      배포 링크
                      <ExternalLink data-icon="inline-end" aria-hidden="true" />
                    </a>
                ) : (
                    <span
                      aria-disabled="true"
                      className={cn(
                        buttonVariants(),
                        styles.disabledPrimaryLink,
                        "w-full",
                      )}
                    >
                      배포 링크
                      <ExternalLink data-icon="inline-end" aria-hidden="true" />
                    </span>
                )}
              </div>
            </div>

            {project.members.length > 0 && (
              <section className={styles.railSection} aria-labelledby="project-team-title">
                <h2 id="project-team-title" className={styles.railTitle}>참여 멤버</h2>
                <ul className={styles.memberList}>
                  {project.members.map((member) => (
                    <li key={member.id}>
                      {member.slug ? (
                        <Link href={`/wiki/${member.slug}`}>{member.name}</Link>
                      ) : (
                        <span>{member.name}</span>
                      )}
                      <small>{member.role}</small>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>

          <div className={styles.projectMain}>
            <ProjectGallery
              images={projectImages}
              title={project.title}
              youtubeUrl={project.youtube}
            />

            <article id="project-story" className={styles.storyArticle}>
              <WikiContent
                text={project.markdown}
                className={docsStyles.prose}
              />
            </article>
          </div>

          {headings.length > 0 && (
            <aside className={styles.tocRail}>
              <ProjectToc items={headings} />
            </aside>
          )}
        </section>
      </div>
    </div>
  )
}

function headingId(title: string) {
  return title
    .trim()
    .toLocaleLowerCase("ko")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "")
}
