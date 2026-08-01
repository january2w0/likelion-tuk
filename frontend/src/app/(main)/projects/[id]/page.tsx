import Link from "next/link"
import { ArrowLeft, ExternalLink, CodeXml as Github, Award, BookOpen } from "lucide-react"
import { projects } from "@/lib/projects-data"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>
}

/* ─── 디자인 시스템 기반의 공통 에디토리얼 섹션 헤더 컴포넌트 ─── */
function ProjectSectionHeader({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <span className="font-mono text-xs font-bold tracking-widest text-primary/70 uppercase">
          {index}
        </span>
        <div className="h-px flex-1 bg-white/5" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-bold tracking-tight text-white">{title}</h3>
    </div>
  )
}

/* ─── 크루 한글 이름 영어 깃허브 ID 매핑 헬퍼 함수 ─── */
const getGithubUrl = (name: string) => {
  const mapping: Record<string, string> = {
    "김철수": "chulsoo-kim",
    "이영희": "younghee-lee",
    "박지민": "jimin-park",
    "정민수": "minsu-jung",
    "한소희": "sohee-han",
    "최준혁": "junhyuk-choi",
    "김나연": "nayeon-kim",
    "이서준": "seojun-lee",
    "박서연": "seoyeon-park",
    "김도윤": "doyun-kim",
    "이하늘": "haneul-lee",
    "정우진": "woojin-jung",
    "김지우": "jiwoo-kim",
    "송민재": "minjae-song",
    "윤서아": "seoa-yoon",
    "장현우": "hyunwoo-jang",
    "김예진": "yejin-kim",
    "이준서": "junseo-lee",
    "오승현": "seunghyun-oh",
    "백지원": "jiwon-baek",
  }
  return `https://github.com/${mapping[name] || "likelion-tuk"}`
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params
  const projectId = Number(id)
  
  // 해당하는 프로젝트 매칭
  const project = projects.find((p) => p.id === projectId)

  // 프로젝트 데이터가 존재하지 않는 경우 처리 (디자인 시스템 Empty 컴포넌트 활용)
  if (!project) {
    return (
      <div className="min-h-screen pt-28 pb-16 bg-[#08090d] flex items-center justify-center">
        <div className="max-w-md w-full px-4 text-center">
          <Empty className="bg-card/50 border border-white/5 backdrop-blur-md rounded-3xl p-8 elevation-3">
            <EmptyHeader>
              <EmptyMedia variant="icon" className="text-muted-foreground/40">
                <BookOpen className="size-8" />
              </EmptyMedia>
              <EmptyTitle className="text-white font-bold tracking-tight">프로젝트를 찾을 수 없습니다</EmptyTitle>
              <EmptyDescription className="text-muted-foreground/80 mt-1">
                존재하지 않거나 삭제된 프로젝트 번호입니다.
              </EmptyDescription>
            </EmptyHeader>
            <div className="mt-6">
              <Link
                href="/projects"
                className={cn(
                  buttonVariants({ variant: "path", size: "path" }),
                  "w-full",
                )}
              >
                <ArrowLeft data-icon="inline-start" />
                목록으로 돌아가기
              </Link>
            </div>
          </Empty>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#08090d] relative text-white">
      {/* 백그라운드 앰비언트 글로우 데코레이터 */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-secondary/[0.02] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        
        {/* 뒤로가기 버튼 - 디자인 시스템 필(Pill) 스타일 조율 */}
        <div className="mb-12">
          <Link
            href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 px-4 py-2 rounded-full backdrop-blur-sm transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group cursor-pointer"
          >
              <ArrowLeft className="size-3.5 transition-transform duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group-hover:-translate-x-0.5 motion-reduce:transform-none" />
            <span>갤러리로 돌아가기</span>
          </Link>
        </div>

        {/* 2-Column 상세 레이아웃 */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          {/* 좌측 메인 상세 영역 - 에디토리얼 아티클 글 형식 */}
          <div className="lg:col-span-2 space-y-12 pr-0 lg:pr-6">
            
            {/* 1. 비주얼 미디어 카드 - 이미지 경계 및 프리미엄 메쉬 배경 */}
            <div className="rounded-3xl border border-white/5 overflow-hidden aspect-video relative bg-gradient-to-br from-muted/20 to-muted/5 elevation-3 group shimmer-decorator">
              {/* 물결치는 프리미엄 메쉬 배경과 노이즈 효과 */}
              <div className="absolute inset-0 bg-premium-mesh opacity-95 group-hover:scale-[1.02] transition-transform duration-700" />
              <div className="absolute inset-0 bg-noise-overlay opacity-[0.06] pointer-events-none" />
              
              {/* 대형 흐릿한 브랜딩 이니셜 */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-9xl font-extrabold text-slate-900/10 tracking-tighter select-none font-mono">
                  {project.title}
                </span>
              </div>
              
              {/* 메쉬 밴드 라벨 */}
              <div className="absolute bottom-6 left-6">
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-800 bg-white/40 px-3.5 py-1 rounded-full backdrop-blur-sm">
                  {project.title.toUpperCase()} · MESH FRAMEWORK
                </span>
              </div>
            </div>

            {/* 2. 핵심 기능 / 상세 특징 - 카드 외곽선을 제거한 자연스러운 에디토리얼 아티클 형식 */}
            <section className="space-y-4">
              <ProjectSectionHeader index="01 / VALUE" title="프로젝트 소개 및 핵심 가치" />
              
              <div className="text-[15px] text-muted-foreground/80 leading-[1.8] space-y-5 font-normal text-pretty">
                <p>
                  본 프로젝트는 사용자 경험의 고도화와 실질적인 문제 해결에 초점을 맞추어 설계되었습니다. 
                  기획 및 디자인 팀과 개발 팀이 긴밀히 소통하여 유기적으로 동작하는 아키텍처를 수립하였으며, 
                  성능 최적화와 안정적인 데이터 연동을 통해 완성도 높은 프로덕트를 빌드했습니다.
                </p>
                <p>
                  특히 사용성 테스트(Usability Testing)를 거쳐 핵심 사용자 플로우의 이탈률을 최소화하였고, 
                  유지보수 가능한 모듈형 컴포넌트 설계를 바탕으로 확장성이 뛰어난 프레임워크 기반 하에 구현되었습니다.
                </p>
              </div>
            </section>

            {/* 3. 기술 스택 상세 - 카드 외곽선을 제거한 자연스러운 칩 정렬 */}
            <section className="space-y-4">
              <ProjectSectionHeader index="02 / TECH STACK" title="사용 기술 스택" />
              
              <div className="flex flex-wrap gap-2.5 mt-2">
                {project.tags.map((tag) => (
                  <div
                    key={tag}
                className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-2 font-mono text-xs text-muted-foreground transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] hover:bg-white/5 hover:text-white"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                    {tag}
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* 우측 사이드바 영역 (Sticky Card - 하나의 완벽한 Info Hub 카드로 병합) */}
          <div className="lg:sticky lg:top-24">
            
            <div className="p-6 sm:p-7 rounded-3xl bg-card/45 border border-white/5 backdrop-blur-xl elevation-3 space-y-6">
              
              {/* 1. 프로젝트 메인 타이틀 */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                  {project.title}
                </h1>
                <div className="flex items-center gap-2 mt-2 text-[10px] font-mono text-muted-foreground/40">
                  <Award className="size-3.5 text-secondary shrink-0" />
                  <span className="tracking-widest uppercase">Project Info Hub</span>
                </div>
              </div>

              <div className="h-px bg-white/5" aria-hidden="true" />

              {/* 2. Overview 메타데이터 요약 */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest font-mono mb-1">
                  Overview
                </h3>
                <div className="space-y-3 text-xs text-muted-foreground/70">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span>진행 기수</span>
                    <span className="font-semibold text-white font-mono">{project.cohort}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span>프로젝트 분류</span>
                    <span className="font-semibold text-white text-right">정기 세션 최종 프로젝트</span>
                  </div>
                  <div className="flex items-center justify-between pb-1">
                    <span>참여 크루 인원</span>
                    <span className="font-semibold text-white font-mono">{project.team.length}명</span>
                  </div>
                </div>
              </div>

              <div className="h-px bg-white/5" aria-hidden="true" />

              {/* 3. 팀원별 깃허브 연동 리스트 박스 */}
              <div className="space-y-3">
                <div className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest font-mono">
                  Crew & GitHub
                </div>
                <div className="grid gap-2">
                  {project.team.map((member) => (
                    <a
                      key={member}
                      href={getGithubUrl(member)}
                      target="_blank"
                      rel="noopener noreferrer"
                        className="flex items-center justify-between p-2 px-2.5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] hover:border-white/10 transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <div className="size-5 rounded-md bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-[9px] font-bold text-primary font-mono group-hover:scale-105 transition-transform shrink-0">
                          {member[0]}
                        </div>
                        <span className="text-xs font-semibold text-white group-hover:text-primary transition-colors">{member}</span>
                      </div>
                      <Github className="size-3.5 text-muted-foreground/30 group-hover:text-white transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="h-px bg-white/5" aria-hidden="true" />

              {/* 4. 액션 버튼 레이아웃 - 가로 2열 나란한 배치 */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                {/* 실시간 데모 실행하기 버튼: 디자인 시스템의 Mesh Gradient CTA */}
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-3 bg-premium-mesh text-slate-950 font-bold rounded-full border border-white/30 hover:opacity-90 active:scale-[var(--scale-press)] transition-[transform,opacity,background-color,border-color,box-shadow] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] shadow-[0_0_24px_oklch(0.78_0.16_220/0.15)] font-sans text-xs tracking-wide cursor-pointer text-center motion-reduce:transform-none"
                >
                  <ExternalLink className="size-3.5 shrink-0" />
                  실시간 데모
                </a>

                {/* GitHub 저장소 방문 버튼: 투명 보더와 정밀 트랜지션 적용 */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-3 bg-white/5 hover:bg-white/10 active:scale-[var(--scale-press)] text-xs text-muted-foreground hover:text-white border border-white/10 hover:border-white/20 rounded-full transition-[transform,background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] font-semibold cursor-pointer text-center motion-reduce:transform-none"
                >
                  <Github className="size-3.5 shrink-0" />
                  GitHub 저장소
                </a>
              </div>

            </div>

        </div>

      </div>
    </div>
    </div>
  )
}

