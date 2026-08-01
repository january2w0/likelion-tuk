export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  cohort: string
  team: string[]
  image?: string
  github: string
  demo: string
}

export const cohorts = ["전체", "12기", "11기", "10기"]

export const projects: Project[] = [
  {
    id: 1,
    title: "StudyMate",
    description: "AI 기반 학습 관리 플랫폼으로 개인화된 학습 경험을 제공합니다. 사용자의 학습 패턴을 분석하여 최적의 학습 계획을 추천합니다.",
    tags: ["React", "Node.js", "OpenAI", "MongoDB"],
    cohort: "12기",
    team: ["김철수", "이영희", "박지민"],
    image: "/projects/studymate.png",
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    title: "CampusEats",
    description: "대학교 주변 맛집 추천 및 공동 배달 매칭 서비스입니다. 학생들이 배달비를 절약하면서 다양한 음식을 즐길 수 있습니다.",
    tags: ["Next.js", "Supabase", "Kakao API"],
    cohort: "12기",
    team: ["정민수", "한소희"],
    image: "/projects/campuseats.png",
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "ResumeBot",
    description: "취업 준비생을 위한 AI 이력서 첨삭 및 면접 연습 서비스입니다. GPT-4를 활용하여 맞춤형 피드백을 제공합니다.",
    tags: ["Vue.js", "FastAPI", "GPT-4", "PostgreSQL"],
    cohort: "11기",
    team: ["최준혁", "김나연", "이서준"],
    image: "/projects/resumebot.png",
    github: "#",
    demo: "#",
  },
  {
    id: 4,
    title: "GreenStep",
    description: "일상 속 탄소 발자국을 추적하고 친환경 습관을 만드는 앱입니다. 게이미피케이션을 통해 지속 가능한 생활을 유도합니다.",
    tags: ["Flutter", "Firebase", "Charts"],
    cohort: "11기",
    team: ["박서연", "김도윤"],
    image: "/projects/greenstep.png",
    github: "#",
    demo: "#",
  },
  {
    id: 5,
    title: "BookBridge",
    description: "중고 전공서적 거래 플랫폼입니다. 학교 인증을 통해 안전한 거래 환경을 제공하고, 직거래 장소를 추천합니다.",
    tags: ["React Native", "Express", "MySQL"],
    cohort: "11기",
    team: ["이하늘", "정우진", "김지우"],
    image: "/projects/bookbridge.png",
    github: "#",
    demo: "#",
  },
  {
    id: 6,
    title: "MentorMatch",
    description: "선후배 멘토링 매칭 서비스입니다. 관심 분야와 경력을 기반으로 최적의 멘토를 추천해드립니다.",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    cohort: "10기",
    team: ["송민재", "윤서아"],
    github: "#",
    demo: "#",
  },
  {
    id: 7,
    title: "ClassNote",
    description: "강의 녹음을 자동으로 텍스트로 변환하고 요약해주는 서비스입니다. 학습 효율을 극대화합니다.",
    tags: ["React", "Python", "Whisper AI"],
    cohort: "10기",
    team: ["장현우", "김예진", "이준서"],
    image: "/projects/classnote.png",
    github: "#",
    demo: "#",
  },
  {
    id: 8,
    title: "RoomieFind",
    description: "대학생 룸메이트 매칭 서비스입니다. 생활 패턴, 취미, 성격을 분석하여 최적의 룸메이트를 찾아드립니다.",
    tags: ["Vue.js", "Node.js", "MongoDB"],
    cohort: "10기",
    team: ["오승현", "백지원"],
    github: "#",
    demo: "#",
  },
  {
    id: 9,
    title: "GlowFit",
    description: "카메라로 운동 자세를 분석해 실시간 교정 피드백을 제공하는 AI 홈 트레이닝 서비스입니다.",
    tags: ["React Native", "TensorFlow", "FastAPI"],
    cohort: "12기",
    team: ["김유진", "박현수", "최다은"],
    image: "/projects/glowfit.png",
    github: "#",
    demo: "#",
  },
  {
    id: 10,
    title: "DevLog",
    description: "동아리 활동과 개발 회고를 기록하고 서로의 시행착오를 공유하는 팀 아카이브 서비스입니다.",
    tags: ["Next.js", "MDX", "Supabase"],
    cohort: "12기",
    team: ["이준호", "윤채원"],
    github: "#",
    demo: "#",
  },
  {
    id: 11,
    title: "PickMe",
    description: "행사와 팀 의사결정을 빠르게 만드는 실시간 참여형 투표 플랫폼입니다.",
    tags: ["Next.js", "NestJS", "Socket.io"],
    cohort: "11기",
    team: ["정하린", "김태윤", "문서영"],
    image: "/projects/pickme.png",
    github: "#",
    demo: "#",
  },
  {
    id: 12,
    title: "SafeRoute",
    description: "늦은 시간 안전한 귀가 경로를 안내하고 가까운 동행을 연결하는 캠퍼스 안전 서비스입니다.",
    tags: ["React Native", "FastAPI", "Kakao Map"],
    cohort: "11기",
    team: ["박지호", "오민서", "한예림"],
    github: "#",
    demo: "#",
  },
]
