export const designSystemSections = [
  { id: "identity", label: "브랜드", title: "브랜드 언어", index: "01", group: "Identity" },
  { id: "colors", label: "색상", title: "색상", index: "02", group: "Foundation" },
  { id: "typography", label: "타입", title: "타이포그래피", index: "03", group: "Foundation" },
  { id: "layout", label: "레이아웃", title: "레이아웃", index: "04", group: "Foundation" },
  { id: "spacing", label: "간격", title: "간격", index: "05", group: "Foundation" },
  { id: "elevation", label: "깊이", title: "표면과 깊이", index: "06", group: "Foundation" },
  { id: "shapes", label: "형태", title: "형태", index: "07", group: "Foundation" },
  { id: "motion", label: "모션", title: "모션", index: "08", group: "Foundation" },
  { id: "buttons", label: "버튼", title: "버튼", index: "09", group: "Primitive" },
  { id: "inputs", label: "입력", title: "입력과 폼", index: "10", group: "Primitive" },
  { id: "tabs", label: "탭", title: "탭과 필터", index: "11", group: "Primitive" },
  { id: "badges", label: "배지", title: "상태 배지", index: "12", group: "Primitive" },
  { id: "cards", label: "카드", title: "카드", index: "13", group: "Primitive" },
  { id: "navigation", label: "내비게이션", title: "내비게이션", index: "14", group: "Primitive" },
  { id: "avatar", label: "프로필", title: "프로필 이미지", index: "15", group: "Primitive" },
  { id: "empty", label: "빈 상태", title: "빈 상태", index: "16", group: "Primitive" },
  { id: "links", label: "링크", title: "링크", index: "17", group: "Primitive" },
  { id: "states", label: "상태", title: "피드백과 데이터 상태", index: "18", group: "Primitive" },
  { id: "product-patterns", label: "페이지 문법", title: "페이지 문법", index: "19", group: "Pattern" },
  { id: "pattern-standards", label: "승격 기준", title: "패턴 승격 기준", index: "20", group: "Governance" },
  { id: "guidelines", label: "적용 원칙", title: "적용 원칙", index: "21", group: "Governance" },
  { id: "responsive", label: "반응형", title: "반응형 기준", index: "22", group: "Governance" },
] as const

export const designSystemGroups = [
  {
    id: "identity",
    label: "정체성",
    description: "브랜드가 어떤 인상과 언어를 반복해야 하는지 정합니다.",
    sectionIds: ["identity"],
  },
  {
    id: "foundations",
    label: "기초 체계",
    description: "색, 글자, 레이아웃, 간격과 움직임의 공통 단위입니다.",
    sectionIds: ["colors", "typography", "layout", "spacing", "elevation", "shapes", "motion"],
  },
  {
    id: "components",
    label: "기본 요소",
    description: "서비스 전역에서 같은 상태와 조작법을 갖는 UI입니다.",
    sectionIds: ["buttons", "inputs", "tabs", "badges", "cards", "navigation", "avatar", "empty", "links", "states"],
  },
  {
    id: "patterns",
    label: "페이지 문법",
    description: "소개, 탐색, 상세, 문서와 운영 화면을 조립하는 기준입니다.",
    sectionIds: ["product-patterns"],
  },
  {
    id: "governance",
    label: "운영 기준",
    description: "새 패턴을 채택하고 반응형 품질을 검수하는 규칙입니다.",
    sectionIds: ["pattern-standards", "guidelines", "responsive"],
  },
] as const

export const sectionGuidance: Record<string, string> = {
  identity: "동아리의 인상은 장식이 아니라 반복되는 색, 문장, 이미지와 정보의 우선순위에서 만들어집니다.",
  colors: "강조색은 행동과 포커스에만 사용하고, 콘텐츠 대부분은 차가운 navy 표면과 높은 글자 대비로 구성합니다.",
  typography: "한국어 문장은 Pretendard로 정확하게 읽히고, 경로·토큰·날짜에만 Geist Mono를 사용합니다.",
  layout: "모든 페이지는 같은 컨테이너, 열 구조와 섹션 간격을 공유하되 정보 목적에 따라 밀도를 바꿉니다.",
  spacing: "4px 단위의 간격을 조합해 요소 내부와 페이지 구획의 리듬을 구분합니다.",
  elevation: "깊이는 그림자보다 표면 명도와 경계선으로 만들며, 겹침이 필요한 UI에만 높은 단계를 사용합니다.",
  shapes: "작은 radius를 기본으로 사용해 제품 도구의 정확한 인상을 유지합니다.",
  motion: "움직임은 저장, 전환, 진행처럼 상태가 바뀌는 순간만 설명합니다.",
  buttons: "행동의 중요도와 결과에 따라 한 화면의 대표 버튼 수를 제한합니다.",
  inputs: "라벨, 도움말, 오류와 포커스 상태가 같은 기준선을 유지해야 합니다.",
  tabs: "같은 화면 안의 보기 전환과 다중 필터를 서로 다른 컨트롤로 구분합니다.",
  badges: "배지는 상태와 분류만 전달하며 장식용 꼬리표로 사용하지 않습니다.",
  cards: "카드는 실제 산출물과 다음 행동을 압축하는 단위이며, 모든 정보를 같은 카드 모양에 넣지 않습니다.",
  navigation: "현재 위치와 다음 이동을 먼저 보여주고, 좁은 화면에서는 항목을 잘라 숨기지 않습니다.",
  avatar: "사진이 없어도 이름과 역할을 잃지 않는 식별 체계를 사용합니다.",
  empty: "빈 화면은 이유와 다음 행동을 함께 설명해야 합니다.",
  links: "이동에는 링크를, 화면 안의 상태 변화에는 버튼을 사용합니다.",
  states: "로딩, 빈 결과, 오류, 성공과 위험 행동을 실제 데이터 영역 안에서 검수합니다.",
  "product-patterns": "각 페이지는 고유한 목적을 갖되 같은 입력–상태–결과 문법으로 연결됩니다.",
  "pattern-standards": "반복 근거와 상태 검증이 없는 조합은 Core로 승격하지 않습니다.",
  guidelines: "Core를 실제 화면에 적용할 때 지켜야 할 최소 기준입니다.",
  responsive: "320px부터 넓은 화면까지 정보 우선순위는 유지하고 배치만 바뀝니다.",
}

export const labDesignSystemSections = [
  { id: "project-card", label: "프로젝트", title: "Project Surface Pattern", index: "C-01", group: "Candidate" },
  { id: "member-card", label: "멤버", title: "Member Identity Pattern", index: "C-02", group: "Candidate" },
  { id: "dashboard-card", label: "관리", title: "Workbench Panel Pattern", index: "C-03", group: "Candidate" },
  { id: "detail-layout", label: "상세", title: "Editorial Detail Layout", index: "C-04", group: "Candidate" },
  { id: "docs-patterns", label: "문서", title: "Docs Workbench Pattern", index: "C-05", group: "Candidate" },
  { id: "wiki-patterns", label: "위키", title: "Wiki Identity Pattern", index: "C-06", group: "Candidate" },
  { id: "motion-demos", label: "Motion", title: "Motion Interaction Demos", index: "L-01", group: "Lab" },
  { id: "home-patterns", label: "홈", title: "Home Signature Scene", index: "L-02", group: "Lab" },
  { id: "brand-surfaces", label: "표면", title: "Brand Surface Experiments", index: "L-03", group: "Lab" },
  { id: "archive-patterns", label: "아카이브", title: "Archive Motion Patterns", index: "L-04", group: "Lab" },
  { id: "composite", label: "복합", title: "Composite Experiments", index: "L-05", group: "Lab" },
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
