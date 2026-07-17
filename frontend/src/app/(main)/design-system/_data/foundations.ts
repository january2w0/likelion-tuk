export const designSystemSections = [
  { id: "colors", label: "색상", title: "Colors", index: "01", group: "Foundation" },
  { id: "typography", label: "타입", title: "Typography", index: "02", group: "Foundation" },
  { id: "spacing", label: "간격", title: "Spacing System", index: "03", group: "Foundation" },
  { id: "elevation", label: "깊이", title: "Elevation & Depth", index: "04", group: "Foundation" },
  { id: "shapes", label: "형태", title: "Shapes", index: "05", group: "Foundation" },
  { id: "motion", label: "모션", title: "Motion", index: "06", group: "Foundation" },
  { id: "buttons", label: "버튼", title: "Buttons", index: "07", group: "Primitive" },
  { id: "inputs", label: "입력", title: "Inputs & Forms", index: "08", group: "Primitive" },
  { id: "tabs", label: "탭", title: "Tabs & Chips", index: "09", group: "Primitive" },
  { id: "badges", label: "배지", title: "Badges", index: "10", group: "Primitive" },
  { id: "cards", label: "카드", title: "Cards", index: "11", group: "Primitive" },
  { id: "navigation", label: "내비게이션", title: "Navigation", index: "12", group: "Primitive" },
  { id: "avatar", label: "Avatar", title: "Avatar", index: "13", group: "Primitive" },
  { id: "empty", label: "Empty", title: "Empty State", index: "14", group: "Primitive" },
  { id: "links", label: "링크", title: "Inline Links", index: "15", group: "Primitive" },
  { id: "product-patterns", label: "제품 패턴", title: "Product Patterns", index: "16", group: "Operating Model" },
  { id: "pattern-standards", label: "승격 기준", title: "Pattern Promotion Model", index: "17", group: "Governance" },
  { id: "guidelines", label: "운영 원칙", title: "Do's and Don'ts", index: "18", group: "Governance" },
  { id: "responsive", label: "반응형", title: "Responsive Behavior", index: "19", group: "Governance" },
] as const

export const labDesignSystemSections = [
  { id: "motion-demos", label: "Motion", title: "Motion Interaction Demos", index: "L-01", group: "Lab" },
  { id: "home-patterns", label: "홈", title: "Home Experience Patterns", index: "L-02", group: "Lab" },
  { id: "brand-surfaces", label: "표면", title: "Brand Surface Experiments", index: "L-03", group: "Lab" },
  { id: "project-card", label: "프로젝트", title: "Project Card Pattern", index: "L-04", group: "Candidate" },
  { id: "member-card", label: "멤버", title: "Member Card Pattern", index: "L-05", group: "Candidate" },
  { id: "dashboard-card", label: "관리", title: "Dashboard Card Pattern", index: "L-06", group: "Candidate" },
  { id: "archive-patterns", label: "아카이브", title: "Archive Patterns", index: "L-07", group: "Lab" },
  { id: "detail-layout", label: "상세", title: "Editorial Detail Layout", index: "L-08", group: "Candidate" },
  { id: "docs-patterns", label: "문서", title: "Docs Patterns", index: "L-09", group: "Candidate" },
  { id: "wiki-patterns", label: "위키", title: "Wiki Patterns", index: "L-10", group: "Candidate" },
  { id: "composite", label: "복합", title: "Composite Patterns", index: "L-11", group: "Lab" },
] as const

export const coverageChecklist = [
  { name: "Core", status: "covered", detail: "토큰과 primitive는 실제 route에서 반복될 때만 남깁니다." },
  { name: "Product", status: "covered", detail: "탐색, 산출물, 문서, 상세, 관리자 상태만 후보로 봅니다." },
  { name: "Lab", status: "covered", detail: "강한 모션, mockup, glow, mesh 실험은 별도 페이지로 격리합니다." },
  { name: "Local", status: "covered", detail: "한 화면의 인상용 연출은 해당 route 안에 둡니다." },
] as const

export const motionTokens = [
  { token: "--duration-fast", value: "160ms", use: "hover, color, compact feedback" },
  { token: "--duration-normal", value: "260ms", use: "card shadow, state transitions" },
  { token: "--duration-enter", value: "520ms", use: "section reveal, first paint rhythm" },
  { token: "--ease-default", value: "cubic-bezier(0.25, 0.1, 0.25, 1)", use: "general UI" },
  { token: "--ease-spring", value: "cubic-bezier(0.22, 1, 0.36, 1)", use: "lift, entrance, emphasis" },
  { token: "--scale-press", value: "0.97", use: "button active feedback" },
] as const

export const designRules = [
  {
    type: "Do",
    items: [
      "Core에 올릴 UI는 두 개 이상의 실제 화면에서 반복될 때만 승인한다.",
      "Product Pattern은 입력, 상태, 결과 중 최소 두 가지를 보여줄 때만 후보로 둔다.",
      "새 스타일은 색, 간격, radius, shadow, motion token으로 설명할 수 있어야 한다.",
      "프로젝트, 문서, 위키, 관리자 화면은 실제 데이터와 다음 행동을 먼저 보여준다.",
    ],
  },
  {
    type: "Don't",
    items: [
      "Lab의 모션, mock browser, glow, mesh를 홈페이지에 직접 복사하지 않는다.",
      "한 화면에서만 쓰는 장식 패턴을 디자인 시스템 기준처럼 노출하지 않는다.",
      "컴포넌트 이름만 만들고 loading, empty, error, focus 상태를 생략하지 않는다.",
      "프로젝트/세션 반복 카드에서 mesh fallback을 실제 산출물처럼 반복하지 않는다.",
      "디자인 시스템 페이지가 실제 홈페이지보다 더 화려해지게 두지 않는다.",
    ],
  },
] as const
