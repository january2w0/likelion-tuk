import Image from "next/image"
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CodeXml as Github,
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
import { cn } from "@/lib/utils"
import { projects } from "@/lib/projects-data"

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>
}

const getGithubUrl = (name: string) => {
  const mapping: Record<string, string> = {
    김철수: "chulsoo-kim",
    이영희: "younghee-lee",
    박지민: "jimin-park",
    정민수: "minsu-jung",
    한소희: "sohee-han",
    최준혁: "junhyuk-choi",
    김나연: "nayeon-kim",
    이서준: "seojun-lee",
    박서연: "seoyeon-park",
    김도윤: "doyun-kim",
    이하늘: "haneul-lee",
    정우진: "woojin-jung",
    김지우: "jiwoo-kim",
    송민재: "minjae-song",
    윤서아: "seoa-yoon",
    장현우: "hyunwoo-jang",
    김예진: "yejin-kim",
    이준서: "junseo-lee",
    오승현: "seunghyun-oh",
    백지원: "jiwon-baek",
  }

  return `https://github.com/${mapping[name] || "likelion-tuk"}`
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params
  const project = projects.find((item) => item.id === Number(id))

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
              존재하지 않거나 삭제된 프로젝트 번호입니다.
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
              <Badge>{project.cohort}</Badge>
              <Badge variant="neutral">정기 세션 최종 프로젝트</Badge>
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
            <div
              className="absolute inset-0 flex items-center justify-center p-8 sm:p-12"
              aria-hidden="true"
            >
              <span className="text-center text-muted-foreground [font-family:var(--font-display)] [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]">
                {project.title}
              </span>
            </div>
          )}
        </figure>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-16">
          <article className="min-w-0">
            <section aria-labelledby="project-overview-title">
              <h2
                id="project-overview-title"
                className="[font-family:var(--font-display)] [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]"
              >
                프로젝트 소개
              </h2>

              <div className="mt-6 max-w-[var(--sys-reading-max)] space-y-5 text-pretty [font-size:var(--sys-type-body-size)] [line-height:var(--sys-type-body-leading)] text-muted-foreground">
                <p className="[font-size:var(--sys-type-body-lg-size)] [line-height:var(--sys-type-body-lg-leading)] text-foreground">
                  {project.description}
                </p>
                <p>
                  본 프로젝트는 사용자 경험의 고도화와 실질적인 문제 해결에
                  초점을 맞추어 설계되었습니다. 기획 및 디자인 팀과 개발 팀이
                  긴밀히 소통하여 유기적으로 동작하는 아키텍처를 수립하였으며,
                  성능 최적화와 안정적인 데이터 연동을 통해 완성도 높은
                  프로덕트를 빌드했습니다.
                </p>
                <p>
                  특히 사용성 테스트를 거쳐 핵심 사용자 플로우의 이탈률을
                  최소화하였고, 유지보수 가능한 모듈형 컴포넌트 설계를 바탕으로
                  확장성이 뛰어난 프레임워크 기반 하에 구현되었습니다.
                </p>
              </div>
            </section>

            <Separator className="my-12" />

            <section aria-labelledby="project-stack-title">
              <h2
                id="project-stack-title"
                className="[font-family:var(--font-display)] [font-size:var(--sys-type-title-size)] [font-weight:var(--sys-type-title-weight)] [letter-spacing:var(--sys-type-title-tracking)] [line-height:var(--sys-type-title-leading)]"
              >
                사용 기술
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Badge variant="neutral">{tag}</Badge>
                  </li>
                ))}
              </ul>
            </section>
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
                  <dt className="text-muted-foreground">진행 기수</dt>
                  <dd>{project.cohort}</dd>
                </div>
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-4">
                  <dt className="text-muted-foreground">프로젝트 분류</dt>
                  <dd>정기 세션 최종 프로젝트</dd>
                </div>
                <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-4">
                  <dt className="text-muted-foreground">참여 크루</dt>
                  <dd>{project.team.length}명</dd>
                </div>
              </dl>
            </section>

            <section className="mt-10" aria-labelledby="project-team-title">
              <h2
                id="project-team-title"
                className="[font-size:var(--sys-type-heading-size)] [font-weight:var(--sys-type-heading-weight)] [line-height:var(--sys-type-heading-leading)]"
              >
                참여 크루
              </h2>
              <ul className="mt-6 border-t border-border">
                {project.team.map((member) => (
                  <li key={member} className="border-b border-border">
                    <a
                      href={getGithubUrl(member)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-12 items-center justify-between gap-4 text-sm font-semibold transition-colors duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
                    >
                      {member}
                      <Github aria-hidden="true" className="size-4 text-muted-foreground" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-10 grid gap-3">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "touch" }), "w-full")}
              >
                실시간 데모
                <ExternalLink data-icon="inline-end" aria-hidden="true" />
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "touch" }),
                  "w-full",
                )}
              >
                GitHub 저장소
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
