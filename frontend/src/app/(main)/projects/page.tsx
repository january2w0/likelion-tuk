import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cohorts, projects } from "@/lib/projects-data"
import styles from "./page.module.css"

export default function ProjectsPage() {
  const projectCohorts = cohorts.slice(1).map((cohort) => ({
    cohort,
    projects: projects.filter((project) => project.cohort === cohort),
  }))

  return (
    <main
      data-surface="stage"
      className={`${styles.page} min-h-screen bg-background pt-[var(--sys-navigation-height)] text-foreground`}
    >
      <header className="mx-auto grid w-full max-w-[var(--sys-container-max)] gap-10 px-[var(--sys-gutter)] py-[clamp(4rem,8vw,7rem)] lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h1 className="[font-family:var(--font-display)] [font-size:var(--sys-type-section-size)] [font-weight:var(--sys-type-section-weight)] [letter-spacing:var(--sys-type-section-tracking)] [line-height:var(--sys-type-section-leading)]">
            프로젝트{" "}
            <br />
            <span className="text-primary">갤러리.</span>
          </h1>
        </div>

        <div className="lg:col-span-4">
          <p className="max-w-[var(--sys-reading-max)] text-pretty [font-size:var(--sys-type-body-lg-size)] [line-height:var(--sys-type-body-lg-leading)] text-muted-foreground">
            멋쟁이사자처럼 한국공학대학교 부원들이 끝없는 고민과 협업 끝에 탄생시킨 열정의 결실들을 감상하세요.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-5">
            <div>
              <dt className="font-mono text-xs font-semibold tracking-[0.12em] text-muted-foreground">
                COHORTS
              </dt>
              <dd className="mt-1 font-mono text-lg font-semibold">
                {String(projectCohorts.length).padStart(2, "0")}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs font-semibold tracking-[0.12em] text-muted-foreground">
                PROJECTS
              </dt>
              <dd className="mt-1 font-mono text-lg font-semibold">
                {String(projects.length).padStart(2, "0")}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="sticky top-[var(--sys-navigation-height)] z-20 border-b border-border bg-background">
        <nav
          aria-label="프로젝트 기수 목차"
          className="mx-auto flex w-full max-w-[var(--sys-container-max)] gap-2 overflow-x-auto px-[var(--sys-gutter)] pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <a
            href="#project-list"
            className={styles.cohortLink}
          >
            전체 <span>{String(projects.length).padStart(2, "0")}</span>
          </a>
          {projectCohorts.map(({ cohort, projects: cohortProjects }) => (
            <a
              key={cohort}
              href={`#cohort-${cohort.replace("기", "")}`}
              className={styles.cohortLink}
            >
              {cohort}
              <span>{String(cohortProjects.length).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
      </div>

      <div
        id="project-list"
        className="mx-auto w-full max-w-[var(--sys-container-max)] scroll-mt-32 px-[var(--sys-gutter)] pb-[var(--sys-section-space)]"
      >
        {projectCohorts.map(({ cohort, projects: cohortProjects }, cohortIndex) => {
          const cohortId = `cohort-${cohort.replace("기", "")}`

          return (
            <section
              key={cohort}
              id={cohortId}
              aria-labelledby={`${cohortId}-title`}
              className="scroll-mt-32"
            >
              {cohortIndex > 0 && <Separator />}
              <div className="py-[clamp(4rem,8vw,7rem)]">
                <header className="mb-10">
                  <h2
                    id={`${cohortId}-title`}
                    className="text-primary [font-family:var(--font-display)] [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]"
                  >
                    {cohort}
                  </h2>
                </header>

                <ul
                  aria-label={`${cohort} 프로젝트`}
                  className="grid auto-rows-fr gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {cohortProjects.map((project) => (
                    <li key={project.id} className="min-w-0">
                      <Link
                        href={`/projects/${project.id}`}
                        aria-label={`${project.title} 프로젝트 상세 보기`}
                        className="group flex h-full min-w-0 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        <figure className="relative aspect-[5/3] overflow-hidden border border-border bg-card">
                          {project.image ? (
                            <Image
                              src={project.image}
                              alt={`${project.title} 프로젝트 화면`}
                              fill
                              sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1279px) 50vw, 33vw"
                              className="object-cover transition-transform duration-[var(--sys-motion-layout)] ease-[var(--sys-ease-standard)] group-hover:scale-[1.01] motion-reduce:transform-none"
                            />
                          ) : (
                            <div
                              className="absolute inset-0 flex items-end justify-end bg-card p-6"
                              aria-hidden="true"
                            >
                              <span className="text-muted-foreground [font-family:var(--font-display)] text-[clamp(4rem,8vw,7rem)] font-bold leading-none tracking-[-0.08em]">
                                {project.title.slice(0, 2).toUpperCase()}
                              </span>
                            </div>
                          )}
                        </figure>

                        <div className="flex flex-1 flex-col pt-5">
                          <h3 className="[font-family:var(--font-display)] [font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [letter-spacing:var(--sys-type-heading-tracking)] [line-height:var(--sys-type-heading-leading)] transition-colors group-hover:text-primary">
                            {project.title}
                          </h3>
                          <p className="mt-3 text-pretty [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                            {project.description}
                          </p>

                          <ul
                            aria-label={`${project.title} 기술 스택`}
                            className="mt-5 flex flex-wrap gap-2"
                          >
                            {project.tags.map((tag) => (
                              <li key={tag}>
                                <Badge variant="neutral">{tag}</Badge>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-auto flex items-end justify-between gap-5 pt-7">
                            <p className="min-w-0 truncate text-sm font-semibold">
                              {project.team.join(", ")}
                            </p>
                            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
                              상세 보기
                              <ArrowUpRight
                                aria-hidden="true"
                                className="size-4 transition-transform duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )
        })}
      </div>
    </main>
  )
}
