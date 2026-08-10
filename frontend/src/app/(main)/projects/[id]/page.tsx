import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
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
import { Separator } from "@/components/ui/separator"
import { TextLink } from "@/components/ui/text-link"
import { WikiContent } from "@/components/wiki/wiki-editor"
import wikiStyles from "@/components/wiki/wiki.module.css"
import { getCachedProjectById, getCachedProjects } from "@/lib/notion-cache"
import { cn } from "@/lib/utils"

export async function generateStaticParams() {
  try {
    return (await getCachedProjects()).map((project) => ({ id: project.id }))
  } catch (error) {
    console.error("[projects/generateStaticParams]", error)
    return []
  }
}

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params
  const project = await getCachedProjectById(id)

  if (!project) {
    return (
      <main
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
      </main>
    )
  }

  return (
    <main
      data-surface="stage"
      className="min-h-screen bg-background pb-[var(--sys-section-space)] pt-[calc(var(--sys-navigation-height)+2rem)] text-foreground"
    >
      <div className="mx-auto w-full max-w-[var(--sys-container-max)] px-[var(--sys-gutter)]">
        <TextLink href="/projects" emphasis="muted" className="mb-8">
          <ArrowLeft aria-hidden="true" />
          프로젝트 갤러리
        </TextLink>

        <header className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end lg:pb-12">
          <div className="lg:col-span-8">
            <div className="mb-5 flex flex-wrap gap-2">
              <Badge>{project.year}</Badge>
            </div>
            <h1 className="text-balance [font-family:var(--font-display)] [font-size:var(--sys-type-section-size)] [font-weight:var(--sys-type-section-weight)] [letter-spacing:var(--sys-type-section-tracking)] [line-height:var(--sys-type-section-leading)]">
              {project.title}
            </h1>
          </div>

          <p className="max-w-[var(--sys-reading-max)] text-pretty [font-size:var(--sys-type-body-lg-size)] [line-height:var(--sys-type-body-lg-leading)] text-muted-foreground lg:col-span-4">
            {project.description}
          </p>
        </header>

        <figure className="relative mt-10 h-[clamp(20rem,55vw,46rem)] overflow-hidden border border-border bg-card">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} 프로젝트 화면`}
              fill
              priority
              sizes="(max-width: 1536px) calc(100vw - 2.5rem), var(--sys-container-max)"
              className="object-contain"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-12" aria-hidden="true">
              <span className="text-center text-muted-foreground [font-family:var(--font-display)] [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]">
                {project.title}
              </span>
            </div>
          )}
        </figure>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-16">
          <article className="min-w-0">
            <WikiContent
              text={project.markdown}
              className={`${wikiStyles.wikiContent} ${wikiStyles.compactContent}`}
            />
          </article>

          <aside className="border-t border-border pt-8 lg:sticky lg:top-[calc(var(--sys-navigation-height)+2rem)] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <section aria-labelledby="project-info-title">
              <h2
                id="project-info-title"
                className="[font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)]"
              >
                프로젝트 정보
              </h2>
              <dl className="mt-6 border-t border-border [font-size:var(--sys-type-body-size)]">
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-4">
                  <dt className="text-muted-foreground">진행 연도</dt>
                  <dd>{project.year}</dd>
                </div>
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-4">
                  <dt className="text-muted-foreground">참여 멤버</dt>
                  <dd>{project.members.length ? `${project.members.length}명` : "추후 등록"}</dd>
                </div>
              </dl>
            </section>

            <section className="mt-10" aria-labelledby="project-stack-title">
              <h2
                id="project-stack-title"
                className="[font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)]"
              >
                사용 기술
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag}><Badge variant="neutral">{tag}</Badge></li>
                ))}
              </ul>
            </section>

            {project.members.length > 0 && (
              <section className="mt-10" aria-labelledby="project-team-title">
                <h2
                  id="project-team-title"
                  className="[font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)]"
                >
                  참여 멤버
                </h2>
                <ul className="mt-5 border-t border-border">
                  {project.members.map((member) => (
                    <li key={member.id} className="border-b border-border">
                      {member.slug ? (
                        <Link className="flex min-h-12 items-center hover:text-primary" href={`/wiki/${member.slug}`}>
                          {member.name}
                        </Link>
                      ) : (
                        <span className="flex min-h-12 items-center">{member.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {(project.demo || project.github) && <Separator className="my-10" />}

            <div className="grid gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "touch" }), "w-full")}
                >
                  실시간 데모
                  <ExternalLink data-icon="inline-end" aria-hidden="true" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "touch" }), "w-full")}
                >
                  GitHub 저장소
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
