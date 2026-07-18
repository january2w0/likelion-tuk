export const tokenAuthority = {
  source: "@/app/(main)/design-system/_data/tokens.ts",
  rule: "코드와 specimen은 이 파일을 기준으로 삼고 Markdown은 설명과 결정 기록만 유지합니다.",
} as const

export const brandColors = [
  {
    name: "Signal Ice",
    token: "--secondary",
    oklch: "oklch(0.94 0.045 205)",
    hex: "#c9f5fa",
    darkOklch: "oklch(0.82 0.08 205)",
    darkHex: "#83d4dd",
    role: "빈 상태, 안내 표면, 얕은 강조",
  },
  {
    name: "Action Sky",
    token: "--primary",
    oklch: "oklch(0.63 0.18 235)",
    hex: "#0096e5",
    darkOklch: "oklch(0.72 0.16 232)",
    darkHex: "#00b4f7",
    role: "CTA, active, focus, corner mark",
  },
  {
    name: "Process Cyan",
    token: "--chart-3",
    oklch: "oklch(0.76 0.115 205)",
    hex: "#3dc6d4",
    darkOklch: "oklch(0.70 0.12 205)",
    darkHex: "#00b3c2",
    role: "진행, 자료 수, 보조 active",
  },
  {
    name: "Deep Sky",
    token: "--chart-4",
    oklch: "oklch(0.42 0.13 238)",
    hex: "#00538a",
    darkOklch: "oklch(0.58 0.13 235)",
    darkHex: "#0085bc",
    role: "차트, 링크 hover, 강한 정보 신호",
  },
  {
    name: "Command Navy",
    token: "--chart-5",
    oklch: "oklch(0.27 0.07 230)",
    hex: "#002c42",
    darkOklch: "oklch(0.34 0.08 232)",
    darkHex: "#003e5a",
    role: "헤드라인, 코드 표면, 높은 대비 기준색",
  },
] as const

export const surfaceColors = [
  { name: "Page Field", token: "--background", oklch: "oklch(0.985 0.012 214)", darkOklch: "oklch(0.115 0.02 232)", desc: "페이지 바닥. 기본 런타임은 dark, light는 문서/본문형 화면용" },
  { name: "Panel", token: "--card", oklch: "oklch(0.998 0.004 214)", darkOklch: "oklch(0.155 0.024 232)", desc: "반복 카드와 정보 패널" },
  { name: "Soft Field", token: "--muted", oklch: "oklch(0.965 0.01 215)", darkOklch: "oklch(0.20 0.026 232)", desc: "카드 내부 보조 행, skeleton, disabled" },
  { name: "Selected Fill", token: "--accent", oklch: "oklch(0.94 0.045 205)", darkOklch: "oklch(0.235 0.048 228)", desc: "선택된 탭, hover 행, 현재 필터" },
  { name: "Hairline", token: "--border", oklch: "oklch(0.88 0.018 220)", darkOklch: "oklch(0.30 0.036 230)", desc: "구획선과 낮은 대비 border" },
  { name: "Field", token: "--input", oklch: "oklch(0.965 0.01 215)", darkOklch: "oklch(0.18 0.026 232)", desc: "검색, 폼, 편집 입력 표면" },
] as const

export const textColors = [
  {
    name: "Foreground",
    token: "--foreground",
    oklch: "oklch(0.20 0.035 232)",
    darkOklch: "oklch(0.96 0.008 220)",
    className: "text-foreground",
    sample: "기본 텍스트 · 헤드라인, 본문",
  },
  {
    name: "Muted FG",
    token: "--muted-foreground",
    oklch: "oklch(0.48 0.035 225)",
    darkOklch: "oklch(0.74 0.035 220)",
    className: "text-muted-foreground",
    sample: "보조 텍스트 · 캡션, 메타데이터",
  },
  {
    name: "Primary",
    token: "--primary",
    oklch: "oklch(0.63 0.18 235)",
    darkOklch: "oklch(0.72 0.16 232)",
    className: "text-primary",
    sample: "주요 행동과 focus 신호",
  },
  {
    name: "Secondary / Inverse",
    token: "--secondary",
    oklch: "oklch(0.94 0.045 205)",
    darkOklch: "oklch(0.82 0.08 205)",
    className: "text-chart-4",
    sample: "안내, 선택 배경, 부드러운 상태 신호",
  },
] as const

export const semanticColors = [
  {
    name: "Success",
    token: "--ds-status-success",
    oklch: "oklch(0.48 0.14 155)",
    darkOklch: "oklch(0.76 0.14 155)",
    desc: "완료 · 공개 · 정상 동기화",
    className: "text-[var(--ds-status-success)]",
  },
  {
    name: "Warning",
    token: "--ds-status-warning",
    oklch: "oklch(0.63 0.15 75)",
    darkOklch: "oklch(0.8 0.15 80)",
    desc: "주의 · 보완 필요 · 지연",
    className: "text-[var(--ds-status-warning)]",
  },
  {
    name: "Destructive",
    token: "--destructive",
    oklch: "oklch(0.577 0.245 27.3)",
    darkOklch: "oklch(0.68 0.20 25)",
    desc: "에러 · 삭제 · 위험 동작",
    className: "bg-destructive",
  },
  {
    name: "Ring",
    token: "--ring",
    oklch: "oklch(0.63 0.18 235)",
    darkOklch: "oklch(0.72 0.16 232)",
    desc: "포커스 링 · 접근성 표시",
    className: "bg-ring",
  },
] as const

export const trackColors = [
  {
    name: "기획/디자인",
    gradient: "from-track-design to-track-design-end",
    tokens: "--track-design → --track-design-end",
  },
  {
    name: "프론트엔드",
    gradient: "from-primary to-track-frontend-end",
    tokens: "--primary → --track-frontend-end",
  },
  {
    name: "백엔드",
    gradient: "from-chart-3 to-track-backend-end",
    tokens: "--chart-3 → --track-backend-end",
  },
] as const

export const typographySpecs = [
  {
    token: "hero-display",
    size: "36px mobile / 56px desktop",
    weight: "700",
    lineHeight: "1.08",
    letterSpacing: "0",
    use: "홈 hero처럼 첫 화면의 정체성을 말할 때만",
  },
  {
    token: "section-title",
    size: "24px mobile / 28px desktop",
    weight: "700",
    lineHeight: "1.15",
    letterSpacing: "0",
    use: "페이지 섹션 제목",
  },
  {
    token: "title-lg",
    size: "20px (text-xl)",
    weight: "600-700",
    lineHeight: "1.3",
    letterSpacing: "0",
    use: "카드 제목, 서브섹션, 상세 블록",
  },
  {
    token: "title-md",
    size: "18px (text-lg)",
    weight: "600",
    lineHeight: "1.4",
    letterSpacing: "0",
    use: "팀원 이름, 라벨",
  },
  {
    token: "body-md",
    size: "14px (text-sm)",
    weight: "400",
    lineHeight: "1.67",
    letterSpacing: "0",
    use: "본문, 설명, 기본 텍스트",
  },
  {
    token: "caption",
    size: "12px (text-xs)",
    weight: "500",
    lineHeight: "1.33",
    letterSpacing: "0",
    use: "캡션, 메타데이터, 기수",
  },
  {
    token: "mono",
    size: "14px (text-sm)",
    weight: "400",
    lineHeight: "1.5",
    letterSpacing: "0",
    use: "코드, 토큰명, 기술 라벨",
  },
] as const

export const spacingTokens = [
  { token: "xxs", value: "2px", use: "인라인 micro-gap, 아이콘 오프셋" },
  { token: "xs", value: "4px", use: "스워치 내부 패딩, 토글 인셋" },
  { token: "sm", value: "8px", use: "뱃지 패딩, 인라인 gap, 카드 내부 micro" },
  { token: "md", value: "12px", use: "입력 필드 패딩, 버튼 내부 gap" },
  { token: "lg", value: "16px", use: "카드 패딩 compact, 네비 아이템 gap" },
  { token: "xl", value: "24px", use: "카드 패딩 default, 그리드 거터" },
  { token: "xxl", value: "32px", use: "카드 패딩 spacious, 섹션 내부 gap" },
  { token: "section", value: "64px", use: "Core 문서 섹션 간 수직 리듬" },
] as const

export const elevationLevels = [
  { level: 0, name: "Flat", className: "elevation-0", desc: "shadow 없음", use: "문서 본문, 구획선만 있는 표면" },
  { level: 1, name: "Panel", className: "elevation-1", desc: "inset hairline + 2px shadow", use: "기본 카드, 테이블, 폼 표면" },
  { level: 2, name: "Raised", className: "elevation-2", desc: "낮은 drop shadow", use: "선택된 카드, 중요한 artifact" },
  { level: 3, name: "Overlay", className: "elevation-3", desc: "중간 overlay shadow", use: "popover, dropdown, sticky info hub" },
  { level: 4, name: "Modal", className: "elevation-4", desc: "가장 높은 overlay shadow", use: "dialog, modal, command surface" },
] as const

export const radiusSpecs = [
  { token: "radius-sm", value: "calc(0.375rem - 4px)", display: "2px", use: "배지, 테이블 행, 작은 상태 칩" },
  { token: "radius-md", value: "calc(0.375rem - 2px)", display: "4px", use: "입력 필드, segmented control" },
  { token: "radius-lg", value: "0.375rem", display: "6px", use: "버튼, 카드 내부 미디어" },
  { token: "radius-xl", value: "calc(0.375rem + 4px)", display: "10px", use: "큰 제품 표면과 specimen frame" },
  { token: "pill", value: "deprecated", display: "6px", use: "기존 클래스명은 유지하지만 시각적으로 pill을 만들지 않는다." },
  { token: "full", value: "9999px", display: "9999px", use: "아바타, 원형 아이콘 버튼" },
] as const

export const breakpoints = [
  { name: "mobile", width: "< 640px", changes: "1열 레이아웃, 네비게이션 햄버거, 히어로 text-3xl" },
  { name: "tablet", width: "640-1023px", changes: "2열 그리드, 네비 수평 유지, 카드 2-up" },
  { name: "desktop", width: "1024-1279px", changes: "3열 그리드, 풀 네비, max-w-5xl 컨테이너" },
  { name: "wide", width: ">= 1280px", changes: "컨텐츠 max-width 고정, 외곽 여백 확장" },
] as const
