import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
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
      <div
        id="project-list"
        className="mx-auto w-full max-w-[var(--sys-container-max)] scroll-mt-32 px-[var(--sys-gutter)] pb-[var(--sys-section-space)]"
      >
        {projectCohorts.map(
          ({ cohort, projects: cohortProjects }, cohortIndex) => {
            const cohortId = `cohort-${cohort.replace("기", "")}`
            const isLatest = cohortIndex === 0

            return (
              <section
                key={cohort}
                id={cohortId}
                aria-labelledby={`${cohortId}-title`}
                className={`scroll-mt-32 ${cohortIndex > 0 ? "border-t border-border" : ""}`}
              >
                <div className="grid gap-y-10 py-[clamp(4rem,8vw,7rem)] lg:grid-cols-12 lg:gap-x-[clamp(2rem,4vw,4.5rem)]">
                  {isLatest ? (
                    <aside className="self-start lg:sticky lg:top-[calc(var(--sys-navigation-height)+2rem)] lg:col-span-4 lg:col-start-9 lg:row-start-1">
                      <h1 className="text-balance [font-family:var(--font-display)] [font-size:var(--sys-type-section-size)] [font-weight:var(--sys-type-section-weight)] [letter-spacing:var(--sys-type-section-tracking)] [line-height:var(--sys-type-section-leading)]">
                        프로젝트 <br />
                        <span className="text-primary">갤러리.</span>
                      </h1>
                      <p className="mt-8 max-w-[var(--sys-reading-max)] text-pretty [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                        멋쟁이사자처럼 한국공학대학교 부원들이 끝없는 고민과
                        협업 끝에 탄생시킨 열정의 결실들을 감상하세요.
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
                      <nav
                        aria-label="프로젝트 기수 목차"
                        className="mt-12 grid grid-cols-2 gap-x-7 gap-y-1"
                      >
                        <a href="#project-list" className={styles.cohortLink}>
                          전체{" "}
                          <span>
                            {String(projects.length).padStart(2, "0")}
                          </span>
                        </a>
                        {projectCohorts.map(
                          ({ cohort: navCohort, projects: navProjects }) => (
                            <a
                              key={navCohort}
                              href={`#cohort-${navCohort.replace("기", "")}`}
                              className={styles.cohortLink}
                            >
                              {navCohort}
                              <span>
                                {String(navProjects.length).padStart(2, "0")}
                              </span>
                            </a>
                          ),
                        )}
                      </nav>
                    </aside>
                  ) : (
                    <header className="self-start lg:sticky lg:top-[calc(var(--sys-navigation-height)+2rem)] lg:col-span-3">
                      <h2
                        id={`${cohortId}-title`}
                        className="text-primary [font-family:var(--font-display)] [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]"
                      >
                        {cohort}
                      </h2>
                    </header>
                  )}

                  <div
                    className={
                      isLatest
                        ? "lg:col-span-8 lg:col-start-1 lg:row-start-1"
                        : "lg:col-span-9"
                    }
                  >
                    {isLatest && (
                      <header className="mb-8">
                        <h2
                          id={`${cohortId}-title`}
                          className="text-primary [font-family:var(--font-display)] [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]"
                        >
                          {cohort}
                        </h2>
                      </header>
                    )}

                    <ul
                      aria-label={`${cohort} 프로젝트`}
                      className={styles.projectGallery}
                    >
                      {cohortProjects.map((project, projectIndex) => (
                        <li
                          key={project.id}
                          className={`${styles.projectWork} min-w-0`}
                        >
                          <Link
                            href={`/projects/${project.id}`}
                            aria-label={`${project.title} 프로젝트 상세 보기`}
                            className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                          >
                            <figure className="relative aspect-[5/3] overflow-hidden bg-card">
                              {project.image ? (
                                <Image
                                  src={project.image}
                                  alt={`${project.title} 프로젝트 화면`}
                                  fill
                                  priority={isLatest && projectIndex < 2}
                                  sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1023px) 50vw, 28vw"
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

                            <div className="mt-5 flex min-w-0 flex-col">
                              <div className="flex items-start justify-between gap-5">
                                <h3 className="[font-family:var(--font-display)] [font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [letter-spacing:var(--sys-type-heading-tracking)] [line-height:var(--sys-type-heading-leading)] transition-colors group-hover:text-primary">
                                  {project.title}
                                </h3>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="mt-1 size-5 shrink-0 text-primary transition-transform duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                                />
                              </div>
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

                              <div className="flex items-end justify-between gap-5 pt-6">
                                <p className="min-w-0 truncate text-sm font-semibold">
                                  {project.team.join(", ")}
                                </p>
                                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
                                  상세 보기
                                </span>
                              </div>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            )
          },
        )}
      </div>
    </main>
  )
}
