import type { ReactNode } from "react"

import homeStyles from "@/components/home/home.module.css"

import { ComponentShowcase } from "../_components/component-showcase"
import { HomeActivityAccordion } from "../_lab-components/activity-accordion"
import { HomeAnnualTimeline } from "../_lab-components/annual-timeline"
import { HomeProjectGallery } from "../_lab-components/project-gallery"
import { HomeStorySwitcher } from "../_lab-components/story-switcher"
import { HomeTrackGrid } from "../_lab-components/track-grid"
import styles from "../design-system-v2.module.css"

function HomePreviewSurface({
  children,
  surface = "dark",
}: {
  children: ReactNode
  surface?: "dark" | "sheet"
}) {
  return (
    <div
      className={`${homeStyles.page} ds-home-preview-scope`}
      data-project-theme={surface === "dark" ? "dark" : undefined}
      data-surface={surface}
    >
      {children}
    </div>
  )
}

const stories = [
  {
    kicker: "MAKE",
    title: "국내 최대 규모 IT 창업 동아리에서 경험하는, 초대형 해커톤",
    description: "전국의 아기사자들이 한자리에 모여 2박 3일 동안 아이디어를 실제 서비스로 구현합니다. 짧고 강한 몰입 속에서 기획부터 배포까지 전 과정을 경험합니다.",
    image: "/massive_hackathon.webp",
  },
  {
    kicker: "CONNECT",
    title: "세계를 잇는, 멋대 글로벌 네트워크",
    description: "국내를 넘어 다양한 대학의 아기사자들과 교류하며 시야를 확장합니다. 서로 다른 배경과 기술을 연결해 더 큰 프로젝트를 시작합니다.",
    image: "/global_network.webp",
  },
  {
    kicker: "GROW",
    title: "연합 행사로 더 넓은 네트워킹, 더 큰 성장까지",
    description: "연합 해커톤과 네트워킹에서 다른 시선을 만나고, 팀으로 문제를 풀어냅니다. 함께 만든 결과가 다음 도전의 기준이 됩니다.",
    image: "/hackathon_event.webp",
  },
]

const activities = [
  {
    number: "01",
    title: "주간 세션",
    englishTitle: "Weekly Session",
    description: "개발 기초부터 트랙별 실습까지, 정기 세션에서 직접 코드를 작성하며 배운 내용을 자기 것으로 만듭니다.",
    image: "/images/weekly_session.png",
  },
  {
    number: "02",
    title: "멘토링",
    englishTitle: "Mentoring",
    description: "현업 선배와 전문가의 피드백을 통해 기술적인 한계를 넘고, 진로와 다음 성장 방향을 구체적으로 점검합니다.",
    image: "/images/mentoring.png",
  },
  {
    number: "03",
    title: "프로젝트",
    englishTitle: "Team Project",
    description: "기획자, 디자이너, 개발자가 역할을 나누고 사용자에게 실제로 작동하는 디지털 서비스를 끝까지 구현합니다.",
    image: "/images/project.png",
  },
  {
    number: "04",
    title: "컨퍼런스",
    englishTitle: "Conference",
    description: "전국 대학 네트워킹과 기술 컨퍼런스, 연합 행사에서 프로젝트를 공유하고 새로운 협업의 접점을 만듭니다.",
    image: "/images/conference.png",
  },
]

const timelineEvents = [
  { title: "참여 대학 모집", start: 1, end: 2, type: "moment" as const, track: 1 },
  { title: "운영진 가입 마감", start: 2, end: 3, type: "moment" as const, track: 1 },
  { title: "대표 LT", start: 2, end: 3, type: "moment" as const, track: 2 },
  { title: "아기사자 가입 마감", start: 3, end: 4, type: "moment" as const, track: 2 },
  { title: "전체 OT", start: 3, end: 4, type: "moment" as const, track: 3 },
  { title: "교육 자료 지급", start: 3, end: 4, type: "moment" as const, track: 4 },
  { title: "1학기 스터디", start: 3, end: 7, type: "period" as const, track: 1 },
  { title: "중앙 아이디어톤", start: 5, end: 6, type: "moment" as const, track: 2 },
  { title: "중앙 해커톤", start: 7, end: 9, type: "moment" as const, track: 1 },
  { title: "2학기 스터디", start: 9, end: 13, type: "period" as const, track: 1 },
  { title: "권역별 연합 해커톤 & 기업 연계 해커톤", start: 9, end: 13, type: "moment" as const, track: 2 },
]

const projects = [
  { title: "StudyMate", description: "학습 패턴을 분석해 개인별 계획과 피드백을 제안하는 AI 학습 파트너", image: "/projects/studymate.png", tech: ["React", "Node.js", "OpenAI"], cohort: "12TH" },
  { title: "CampusEats", description: "학교 주변 메뉴 탐색부터 공동 주문까지 한 번에 연결하는 캠퍼스 푸드 플랫폼", image: "/projects/campuseats.png", tech: ["Next.js", "Supabase", "Kakao"], cohort: "12TH" },
  { title: "ResumeBot", description: "이력서를 분석하고 직무별 모의 면접을 제공하는 취업 준비 서비스", image: "/projects/resumebot.png", tech: ["Vue", "FastAPI", "GPT-4"], cohort: "11TH" },
  { title: "GreenStep", description: "일상 속 친환경 실천을 기록하고 탄소 절감량을 시각화하는 모바일 서비스", image: "/projects/greenstep.png", tech: ["Flutter", "Firebase", "Charts"], cohort: "11TH" },
  { title: "GlowFit", description: "카메라로 자세를 분석해 실시간 교정 피드백을 제공하는 운동 코치", image: "/projects/glowfit.png", tech: ["React Native", "TensorFlow", "FastAPI"], cohort: "12TH" },
  { title: "PickMe", description: "행사와 팀 의사결정을 빠르게 만드는 실시간 참여형 투표 플랫폼", image: "/projects/pickme.png", tech: ["Next.js", "NestJS", "Socket.io"], cohort: "11TH" },
]

const tracks = [
  { code: "PD", name: "기획 · 디자인", description: "사용자의 문제를 발견하고 제품의 방향을 세운 뒤, 관찰과 프로토타이핑을 통해 사용하기 좋은 경험으로 구체화합니다.", skills: ["Research", "Strategy", "UX/UI", "Figma"], href: "/docs/pm" },
  { code: "FE", name: "프론트엔드", description: "디자인과 데이터를 연결해 빠르고 안정적인 사용자 인터페이스를 구현합니다.", skills: ["React", "Next.js", "TypeScript"], href: "/docs/frontend" },
  { code: "BE", name: "백엔드", description: "서비스의 데이터와 비즈니스 로직을 안전하게 지탱하는 서버 구조를 설계합니다.", skills: ["API", "Database", "Cloud"], href: "/docs/backend" },
]

export function StorySwitcherComponentSpecimen() {
  return (
    <section id="story-switcher-component">
      <ComponentShowcase
        title="Story switcher"
        previewLayout="wide"
        previewTone="light"
        preview={<HomePreviewSurface surface="sheet"><HomeStorySwitcher stories={stories} /></HomePreviewSurface>}
        code={'import { HomeStorySwitcher } from "@/app/(main)/design-system/_lab-components/story-switcher"\n\n<HomeStorySwitcher stories={stories} />'}
      />
    </section>
  )
}

export function ActivityAccordionComponentSpecimen() {
  return (
    <section id="activity-accordion-component">
      <ComponentShowcase
        title="Activity accordion"
        previewLayout="wide"
        preview={(
          <HomePreviewSurface>
            <HomeActivityAccordion activities={activities} className={styles.labActivityAccordion} />
          </HomePreviewSurface>
        )}
        code={'import { HomeActivityAccordion } from "@/app/(main)/design-system/_lab-components/activity-accordion"\n\n<HomeActivityAccordion activities={activities} />'}
      />
    </section>
  )
}

export function AnnualTimelineComponentSpecimen() {
  return (
    <section id="annual-timeline-component">
      <ComponentShowcase
        title="Annual timeline"
        previewLayout="wide"
        preview={<HomePreviewSurface><HomeAnnualTimeline className={styles.timelineSpecimen} year={2026} events={timelineEvents} note="* 연간 일정은 변경될 수 있으며, 해당 시점에 상세 공지 및 가이드가 배포될 예정입니다." /></HomePreviewSurface>}
        code={'import { HomeAnnualTimeline } from "@/app/(main)/design-system/_lab-components/annual-timeline"\n\n<HomeAnnualTimeline year={2026} events={events} />'}
      />
    </section>
  )
}

export function ProjectGalleryComponentSpecimen() {
  return (
    <section id="project-gallery-component">
      <ComponentShowcase
        title="Project gallery"
        previewLayout="wide"
        preview={<HomePreviewSurface><HomeProjectGallery projects={projects} /></HomePreviewSurface>}
        code={'import { HomeProjectGallery } from "@/app/(main)/design-system/_lab-components/project-gallery"\n\n<HomeProjectGallery projects={projects} />'}
      />
    </section>
  )
}

export function TrackGridComponentSpecimen() {
  return (
    <section id="track-grid-component">
      <ComponentShowcase
        title="Track grid"
        previewLayout="wide"
        preview={<HomePreviewSurface><HomeTrackGrid tracks={tracks} /></HomePreviewSurface>}
        code={'import { HomeTrackGrid } from "@/app/(main)/design-system/_lab-components/track-grid"\n\n<HomeTrackGrid tracks={tracks} />'}
      />
    </section>
  )
}
