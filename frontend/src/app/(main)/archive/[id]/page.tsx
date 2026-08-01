import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  User,
  Layers,
  Award,
  Clock,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { sessions } from "@/lib/sessions-data";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SessionDetailPageProps = {
  params: Promise<{ id: string }>;
};

/* ─── 디자인 시스템 기반의 공통 에디토리얼 섹션 헤더 컴포넌트 ─── */
function SessionSectionHeader({ index, title }: { index: string; title: string }) {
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
  );
}

export default async function SessionDetailPage({ params }: SessionDetailPageProps) {
  const { id } = await params;
  const sessionId = Number(id);

  // 해당하는 세션 매칭
  const session = sessions.find((s) => s.id === sessionId);

  // 세션 데이터가 존재하지 않는 경우 처리
  if (!session) {
    return (
      <div className="min-h-screen pt-28 pb-16 bg-[#08090d] flex items-center justify-center">
        <div className="max-w-md w-full px-4 text-center">
          <Empty className="bg-card/50 border border-white/5 backdrop-blur-md rounded-3xl p-8 elevation-3">
            <EmptyHeader>
              <EmptyMedia variant="icon" className="text-muted-foreground/40">
                <BookOpen className="size-8" />
              </EmptyMedia>
              <EmptyTitle className="text-white font-bold tracking-tight">세션을 찾을 수 없습니다</EmptyTitle>
              <EmptyDescription className="text-muted-foreground/80 mt-1">
                존재하지 않거나 삭제된 세션 번호입니다.
              </EmptyDescription>
            </EmptyHeader>
            <div className="mt-6">
              <Link
                href="/archive"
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
    );
  }

  // 신청 상태 헬퍼 함수
  const renderApplyButton = () => {
    switch (session.applyStatus) {
      case "open":
        return (
          <a
            href={session.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-premium-mesh text-slate-950 font-bold rounded-full border border-white/30 hover:opacity-90 active:scale-[var(--scale-press)] transition-[transform,opacity,background-color,border-color,box-shadow] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] shadow-[0_0_24px_oklch(0.78_0.16_220/0.15)] font-sans text-sm tracking-wide cursor-pointer text-center motion-reduce:transform-none"
          >
            <Sparkles className="size-4 shrink-0" />
            세션 신청하기
          </a>
        );
      case "ready":
        return (
          <div className="flex items-center justify-center gap-2 w-full py-3.5 bg-white/10 text-white font-bold rounded-full border border-white/15 cursor-not-allowed text-center text-sm tracking-wide">
            <Clock className="size-4 shrink-0 text-secondary" />
            신청 오픈 대기 중
          </div>
        );
      case "closed":
      default:
        return (
          <div className="flex items-center justify-center gap-2 w-full py-3.5 bg-white/5 text-muted-foreground/50 font-bold rounded-full border border-white/5 cursor-not-allowed text-center text-sm tracking-wide">
            신청이 마감되었습니다
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[#08090d] relative text-white">
      {/* 백그라운드 앰비언트 글로우 데코레이터 */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-secondary/[0.02] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        
        {/* 뒤로가기 버튼 */}
        <div className="mb-12">
          <Link
            href="/archive"
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 px-4 py-2 rounded-full backdrop-blur-sm transition-[background-color,border-color,color] duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group cursor-pointer"
          >
              <ArrowLeft className="size-3.5 transition-transform duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group-hover:-translate-x-0.5 motion-reduce:transform-none" />
            <span>아카이브 목록으로 돌아가기</span>
          </Link>
        </div>

        {/* 2-Column 상세 레이아웃 */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          {/* 좌측 메인 상세 영역 */}
          <div className="lg:col-span-2 space-y-12 pr-0 lg:pr-6">
            
            {/* 1. 비주얼 미디어 배너 */}
            <div className="rounded-3xl border border-white/5 overflow-hidden aspect-[21/9] relative bg-gradient-to-br from-muted/20 to-muted/5 elevation-3 group shimmer-decorator">
              {/* 물결치는 프리미엄 메쉬 배경과 노이즈 효과 */}
              <div className={`absolute inset-0 bg-gradient-to-r ${session.gradient} opacity-90 group-hover:scale-[1.02] transition-transform duration-700`} />
              <div className="absolute inset-0 bg-noise-overlay opacity-[0.06] pointer-events-none" />
              
              {/* 대형 흐릿한 브랜딩 이니셜 */}
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <span className="text-4xl sm:text-6xl font-extrabold text-white/10 tracking-tighter select-none font-mono uppercase">
                  {session.title}
                </span>
              </div>
              
              {/* 메쉬 밴드 라벨 */}
              <div className="absolute bottom-6 left-6">
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-900 bg-white/60 px-3.5 py-1 rounded-full backdrop-blur-sm">
                  {session.tags[0].toUpperCase()} STUDY SESSION
                </span>
              </div>
            </div>

            {/* 2. 세션 소개 및 핵심 가치 */}
            <section className="space-y-4">
              <SessionSectionHeader index="01 / VALUE" title="세션 상세 소개 및 학습 목표" />
              
              <div className="text-[15px] text-muted-foreground/85 leading-[1.8] space-y-6 font-normal text-pretty">
                <p>{session.description}</p>
              </div>

              {/* 추천 대상 카드 리스트 */}
              <div className="mt-8 p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md">
                <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  이런 분들께 추천합니다
                </h4>
                <ul className="space-y-2.5">
                  {session.targetAudience.map((target, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground/80 leading-relaxed">
                      <span className="text-primary mt-1 shrink-0">•</span>
                      <span>{target}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 3. 주차별 상세 커리큘럼 일정 */}
            <section className="space-y-4">
              <SessionSectionHeader index="02 / CURRICULUM" title="주차별 세부 학습 계획" />
              
              <div className="mt-4 p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#0d0e12]/60 backdrop-blur-xl shadow-2xl space-y-6">
                {session.detailedPlan.map((plan, idx) => (
                  <div
                    key={idx}
                  className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-8 py-2 group"
                  >
                    {/* 주차 번호 */}
                    <span className="text-sm font-semibold text-neutral-400 shrink-0 w-16 tracking-wider font-sans">
                      {plan.week}
                    </span>
                    
                    {/* 학습 내용 */}
                    <div className="space-y-1 flex-1">
                  <h4 className="text-sm sm:text-[15px] font-semibold text-neutral-200 transition-colors duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group-hover:text-white">
                        {plan.title}
                      </h4>
                      {plan.description && (
                  <p className="max-w-2xl text-xs font-light leading-relaxed text-neutral-500 transition-colors duration-[var(--sys-motion-fast)] ease-[var(--sys-ease-standard)] group-hover:text-neutral-400">
                          {plan.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* 우측 사이드바 영역 (Sticky Card - 하나의 완벽한 Info Hub 카드로 병합) */}
          <div className="lg:sticky lg:top-24">
            
            <div className="p-6 sm:p-7 rounded-3xl bg-card/45 border border-white/5 backdrop-blur-xl elevation-3 space-y-6">
              
              {/* 1. 세션 메인 타이틀 */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                  {session.title}
                </h1>
                <div className="flex items-center gap-2 mt-2 text-[10px] font-mono text-muted-foreground/40">
                  <Award className="size-3.5 text-secondary shrink-0" />
                  <span className="tracking-widest uppercase">Session Info Hub</span>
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
                    <span className="flex items-center gap-1.5">
                      <User className="size-3.5 text-muted-foreground/40" />
                      담당 멘토
                    </span>
                    <span className="font-semibold text-white">{session.mentor}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-muted-foreground/40" />
                      진행 기수
                    </span>
                    <span className="font-semibold text-white font-mono">{session.year}년 {session.semester}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5 text-muted-foreground/40" />
                      세션 일정
                    </span>
                    <span className="font-semibold text-white text-right">{session.schedule}</span>
                  </div>
                  <div className="flex items-center justify-between pb-1">
                    <span className="flex items-center gap-1.5">
                      <Layers className="size-3.5 text-muted-foreground/40" />
                      학습 난이도
                    </span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < session.difficulty
                              ? "bg-[#f97316] shadow-[0_0_6px_rgba(249,115,22,0.8)]"
                              : "bg-white/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-px bg-white/5" aria-hidden="true" />

              {/* 3. 스터디 태그 리스트 */}
              <div className="space-y-3">
                <div className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest font-mono">
                  Study Tags
                </div>
                <div className="flex flex-wrap gap-2">
                  {session.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-xl border border-white/5 bg-white/[0.02] text-xs font-semibold text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="h-px bg-white/5" aria-hidden="true" />

              {/* 4. 액션 버튼 & 신청 마감일 안내 */}
              <div className="space-y-3 pt-1">
                {renderApplyButton()}
                {session.applyStatus !== "closed" && session.applyDeadline && (
                  <div className="text-[10px] font-medium text-center text-muted-foreground/50">
                    신청 마감: {session.applyDeadline}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

