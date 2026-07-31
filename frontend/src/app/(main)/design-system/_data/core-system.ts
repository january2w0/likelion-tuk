export const colorPaletteStandards = [
  {
    family: "Surface",
    description: "페이지와 컴포넌트가 놓이는 다섯 단계의 기본 재질",
    colors: [
      { name: "Stage", token: "--sys-stage", value: "oklch(0.135 0.023 236)", preview: "var(--sys-stage)", tone: "dark" },
      { name: "Workbench", token: "--sys-workbench", value: "oklch(0.17 0.028 236)", preview: "var(--sys-workbench)", tone: "dark" },
      { name: "Raised", token: "--sys-workbench-strong", value: "oklch(0.205 0.032 236)", preview: "var(--sys-workbench-strong)", tone: "dark" },
      { name: "Sheet", token: "--sys-sheet", value: "oklch(0.965 0.014 218)", preview: "var(--sys-sheet)", tone: "light" },
      { name: "Sheet muted", token: "--sys-sheet-muted", value: "oklch(0.925 0.022 218)", preview: "var(--sys-sheet-muted)", tone: "light" },
    ],
  },
  {
    family: "Content",
    description: "텍스트와 경계가 표면 위에서 만드는 기본 대비",
    colors: [
      { name: "Ink", token: "--sys-ink", value: "oklch(0.17 0.025 236)", preview: "var(--sys-ink)", tone: "dark" },
      { name: "Ink muted", token: "--sys-ink-muted", value: "oklch(0.35 0.032 232)", preview: "var(--sys-ink-muted)", tone: "dark" },
      { name: "Inverse", token: "--sys-ink-inverse", value: "oklch(0.955 0.012 218)", preview: "var(--sys-ink-inverse)", tone: "light" },
      { name: "Inverse muted", token: "--sys-ink-inverse-muted", value: "oklch(0.72 0.026 220)", preview: "var(--sys-ink-inverse-muted)", tone: "light" },
      { name: "Rule", token: "--sys-rule", value: "oklch(0.79 0.025 220)", preview: "var(--sys-rule)", tone: "light" },
      { name: "Rule inverse", token: "--sys-rule-inverse", value: "oklch(0.31 0.035 234)", preview: "var(--sys-rule-inverse)", tone: "dark" },
    ],
  },
  {
    family: "Brand",
    description: "행동과 LIKELION TUK의 인상을 만드는 고유 색",
    colors: [
      { name: "Bold", token: "--sys-brand-bold", value: "oklch(0.49 0.17 234)", preview: "var(--sys-brand-bold)", tone: "dark" },
      { name: "Accent", token: "--sys-brand-accent", value: "oklch(0.86 0.075 215)", preview: "var(--sys-brand-accent)", tone: "light" },
      { name: "On bold", token: "--sys-brand-on-bold", value: "oklch(0.955 0.012 218)", preview: "var(--sys-brand-on-bold)", tone: "light" },
      { name: "On accent", token: "--sys-brand-on-accent", value: "oklch(0.12 0.025 236)", preview: "var(--sys-brand-on-accent)", tone: "dark" },
      { name: "Signal", token: "--color-signal", value: "oklch(0.86 0.17 96)", preview: "var(--color-signal)", tone: "light" },
    ],
  },
  {
    family: "Feedback",
    description: "정보·성공·주의·위험·포커스를 구분하는 상태 색",
    colors: [
      { name: "Information", token: "--sys-information-on-dark", value: "oklch(0.78 0.075 215)", preview: "var(--sys-information-on-dark)", tone: "light" },
      { name: "Positive", token: "--sys-positive-on-dark", value: "oklch(0.76 0.10 155)", preview: "var(--sys-positive-on-dark)", tone: "light" },
      { name: "Warning", token: "--sys-warning-on-dark", value: "oklch(0.80 0.11 80)", preview: "var(--sys-warning-on-dark)", tone: "light" },
      { name: "Danger", token: "--sys-danger-on-dark", value: "oklch(0.74 0.15 25)", preview: "var(--sys-danger-on-dark)", tone: "light" },
      { name: "Focus / Sheet", token: "--sys-focus", value: "oklch(0.63 0.18 235)", preview: "oklch(0.63 0.18 235)", tone: "dark" },
      { name: "Focus / Workbench", token: "--sys-focus-on-dark", value: "oklch(0.86 0.075 215)", preview: "var(--sys-focus-on-dark)", tone: "light" },
    ],
  },
] as const

export const surfaceColorStandards = [
  {
    role: "Canvas",
    use: "페이지 기본 재질",
    sheet: { token: "--sys-sheet", value: "oklch(0.965 0.014 218)", preview: "var(--sys-sheet)", surface: "var(--sys-sheet)", foreground: "var(--sys-ink)", kind: "surface" },
    workbench: { token: "--sys-workbench", value: "oklch(0.17 0.028 236)", preview: "var(--sys-workbench)", surface: "var(--sys-workbench)", foreground: "var(--sys-ink-inverse)", kind: "surface" },
  },
  {
    role: "Raised",
    use: "한 단계 구분되는 구획",
    sheet: { token: "--sys-sheet-muted", value: "oklch(0.925 0.022 218)", preview: "var(--sys-sheet-muted)", surface: "var(--sys-sheet)", foreground: "var(--sys-ink)", kind: "surface" },
    workbench: { token: "--sys-workbench-strong", value: "oklch(0.205 0.032 236)", preview: "var(--sys-workbench-strong)", surface: "var(--sys-workbench)", foreground: "var(--sys-ink-inverse)", kind: "surface" },
  },
  {
    role: "Text / primary",
    use: "제목·본문 기본 전경",
    sheet: { token: "--sys-ink", value: "oklch(0.17 0.025 236)", preview: "var(--sys-ink)", surface: "var(--sys-sheet)", foreground: "var(--sys-ink)", kind: "text" },
    workbench: { token: "--sys-ink-inverse", value: "oklch(0.955 0.012 218)", preview: "var(--sys-ink-inverse)", surface: "var(--sys-workbench)", foreground: "var(--sys-ink-inverse)", kind: "text" },
  },
  {
    role: "Text / muted",
    use: "설명·보조 메타데이터",
    sheet: { token: "--sys-ink-muted", value: "oklch(0.35 0.032 232)", preview: "var(--sys-ink-muted)", surface: "var(--sys-sheet)", foreground: "var(--sys-ink-muted)", kind: "text" },
    workbench: { token: "--sys-ink-inverse-muted", value: "oklch(0.72 0.026 220)", preview: "var(--sys-ink-inverse-muted)", surface: "var(--sys-workbench)", foreground: "var(--sys-ink-inverse-muted)", kind: "text" },
  },
  {
    role: "Border / default",
    use: "행·패널·입력 경계",
    sheet: { token: "--border", value: "→ --sys-rule", preview: "var(--sys-rule)", surface: "var(--sys-sheet)", foreground: "var(--sys-ink)", kind: "border" },
    workbench: { token: "--border", value: "→ --sys-rule-inverse", preview: "var(--sys-rule-inverse)", surface: "var(--sys-workbench)", foreground: "var(--sys-ink-inverse)", kind: "border" },
  },
  {
    role: "Action / bold",
    use: "행동 그룹의 대표 행동 1개",
    sheet: { token: "--sys-action", value: "oklch(0.49 0.17 234)", preview: "var(--sys-brand-bold)", surface: "var(--sys-sheet)", foreground: "var(--sys-brand-on-bold)", kind: "action" },
    workbench: { token: "--sys-action-on-dark", value: "oklch(0.86 0.075 215)", preview: "var(--sys-action-on-dark)", surface: "var(--sys-workbench)", foreground: "var(--sys-brand-on-accent)", kind: "action" },
  },
  {
    role: "Action / subtle",
    use: "hover·selected의 낮은 강조",
    sheet: { token: "--sys-action-subtle", value: "action 9%", preview: "color-mix(in oklab, var(--sys-brand-bold) 9%, transparent)", surface: "var(--sys-sheet)", foreground: "var(--sys-ink)", kind: "subtle" },
    workbench: { token: "--sys-action-subtle-on-dark", value: "action 10%", preview: "var(--sys-action-subtle-on-dark)", surface: "var(--sys-workbench)", foreground: "var(--sys-ink-inverse)", kind: "subtle" },
  },
  {
    role: "Focus",
    use: "키보드 focus-visible 전용",
    sheet: { token: "--ring", value: "→ --sys-focus", preview: "oklch(0.63 0.18 235)", surface: "var(--sys-sheet)", foreground: "var(--sys-ink)", kind: "focus" },
    workbench: { token: "--ring", value: "→ --sys-focus-on-dark", preview: "var(--sys-focus-on-dark)", surface: "var(--sys-workbench)", foreground: "var(--sys-ink-inverse)", kind: "focus" },
  },
] as const

export const typeStandards = [
  { key: "display", role: "Display", token: "--sys-type-display-*", size: "clamp(4rem, 10vw, 10rem)", weight: "700", leading: "0.82", tracking: "−0.08em", use: "Home hero와 signature scene 전용", sample: "상상력." },
  { key: "section", role: "Section", token: "--sys-type-section-*", size: "clamp(2.7rem, 5.8vw, 5.6rem)", weight: "700", leading: "1.03", tracking: "−0.06em", use: "에디토리얼 route의 주요 section", sample: "작동하는 결과까지." },
  { key: "title", role: "Title", token: "--sys-type-title-*", size: "clamp(1.75rem, 3vw, 3rem)", weight: "700", leading: "1.10", tracking: "−0.04em", use: "feature·route·large panel 제목", sample: "만들면서 배우는 기록" },
  { key: "heading", role: "Heading", token: "--sys-type-heading-*", size: "1.25rem / 20px", weight: "600", leading: "1.40", tracking: "−0.025em", use: "component·dialog·panel 제목", sample: "프로젝트 공개 상태" },
  { key: "body-lg", role: "Body L", token: "--sys-type-body-lg-*", size: "1rem / 16px", weight: "400", leading: "1.75rem / 28px", tracking: "0", use: "긴 본문과 읽기 중심 화면", sample: "설명은 읽는 속도를 방해하지 않는 폭과 행간을 유지합니다." },
  { key: "body", role: "Body M", token: "--sys-type-body-*", size: "0.875rem / 14px", weight: "400", leading: "1.5rem / 24px", tracking: "0", use: "짧은 설명·목록·component body", sample: "현재 상태와 다음 행동을 짧고 분명하게 설명합니다." },
  { key: "ui", role: "UI", token: "--sys-type-ui-*", size: "0.875rem / 14px", weight: "600", leading: "1.25rem / 20px", tracking: "0", use: "button·tab·field label", sample: "프로젝트 저장" },
  { key: "meta", role: "Meta", token: "--sys-type-meta-*", size: "0.75rem / 12px", weight: "600", leading: "1rem / 16px", tracking: "+0.06em", use: "짧은 분류·상태·기술 label", sample: "CORE · UPDATED 07.27" },
  { key: "code", role: "Code", token: "--sys-type-code-*", size: "0.75rem / 12px", weight: "400", leading: "1.25rem / 20px", tracking: "0", use: "token·경로·코드·식별자", sample: "--sys-action" },
] as const

export const spacingStandards = [
  { token: "--sys-space-0-5", value: "2px", use: "optical correction only" },
  { token: "--sys-space-1", value: "4px", use: "micro inset·icon correction" },
  { token: "--sys-space-1-5", value: "6px", use: "compact control anatomy only" },
  { token: "--sys-space-2", value: "8px", use: "icon–label·dense inline gap" },
  { token: "--sys-space-3", value: "12px", use: "field stack·compact cell padding" },
  { token: "--sys-space-4", value: "16px", use: "default control group·row padding" },
  { token: "--sys-space-5", value: "20px", use: "large control padding·small gutter" },
  { token: "--sys-space-6", value: "24px", use: "panel padding·default grid gap" },
  { token: "--sys-space-8", value: "32px", use: "compact content block" },
  { token: "--sys-space-10", value: "40px", use: "subsection separation" },
  { token: "--sys-space-12", value: "48px", use: "large content group" },
  { token: "--sys-space-16", value: "64px", use: "major content break" },
  { token: "--sys-space-20", value: "80px", use: "large layout break" },
  { token: "--sys-space-24", value: "96px", use: "page section minimum" },
  { token: "--sys-space-36", value: "144px", use: "editorial section maximum" },
] as const

export const buttonSizeStandards = [
  { size: "XS", api: "xs", height: "24px", type: "12 / 16px", weight: "600", padding: "8 / 6px", gap: "4px", icon: "12px", use: "비터치 dense utility" },
  { size: "SM", api: "sm", height: "32px", type: "13 / 16px", weight: "600", padding: "12 / 10px", gap: "6px", icon: "14px", use: "table·toolbar" },
  { size: "MD", api: "default", height: "36px", type: "14 / 20px", weight: "600", padding: "16 / 12px", gap: "8px", icon: "16px", use: "기본 Button" },
  { size: "LG", api: "lg", height: "40px", type: "14 / 20px", weight: "600", padding: "24 / 16px", gap: "8px", icon: "16px", use: "강조 action" },
  { size: "Touch", api: "touch", height: "44px", type: "15 / 20px", weight: "600", padding: "20 / 16px", gap: "8px", icon: "16px", use: "route CTA·mobile hit area" },
] as const

export const buttonVariantStandards = [
  { variant: "Primary", api: "default", foreground: "--primary-foreground", rest: "fill primary · rule primary", hover: "fill primary 84% + foreground", use: "surface가 매핑한 대표 행동 1개" },
  { variant: "Secondary", api: "secondary", foreground: "foreground", rest: "fill secondary 16% · rule secondary 42% + border", hover: "fill secondary 24% · rule secondary 62% + border", use: "대표 행동을 보조하는 안전한 행동" },
  { variant: "Outline", api: "outline", foreground: "foreground", rest: "fill transparent · rule border", hover: "fill accent 20% · rule primary 60% + border", use: "동일 위계의 보조 행동" },
  { variant: "Ghost", api: "ghost", foreground: "muted-foreground", rest: "fill transparent · rule transparent", hover: "fill accent 34%", use: "toolbar와 낮은 위계 행동" },
  { variant: "Destructive", api: "destructive", foreground: "--sys-danger", rest: "fill danger 14% · rule danger 36%", hover: "fill danger 22% · rule danger 58%", use: "되돌리기 어려운 행동" },
  { variant: "Link", api: "link", foreground: "--sys-action", rest: "fill transparent · rule none", hover: "underline · offset 4px", use: "문장 안의 action; navigation은 Link 사용" },
] as const

export const radiusStandards = [
  { token: "--sys-radius-control", value: "0px", use: "button·input·badge의 Core 기본값" },
  { token: "--sys-radius-surface", value: "0px", use: "panel·dialog·empty의 구조 경계" },
  { token: "--sys-radius-workbench", value: "6px", use: "Docs 같은 고밀도 작업면 내부에만 허용" },
  { token: "--sys-radius-round", value: "999rem", use: "avatar·progress dot only" },
] as const

export const depthStandards = [
  { token: "--sys-rule-hair", value: "1px", kind: "rule", use: "section·row·panel boundary" },
  { token: "--sys-rule-strong", value: "2px", kind: "rule", use: "selected·focus·active indicator" },
  { token: "--sys-shadow-raised", value: "0 1px 2px oklch(0.08 0.02 232 / 0.18), 0 12px 32px -20px oklch(0.08 0.02 232 / 0.42)", kind: "shadow", use: "popover·floating toolbar" },
  { token: "--sys-shadow-overlay", value: "0 2px 8px oklch(0.08 0.02 232 / 0.22), 0 28px 72px -24px oklch(0.08 0.02 232 / 0.58)", kind: "shadow", use: "dialog·modal only" },
] as const

export const iconStandards = [
  { token: "--sys-icon-sm", value: "16px", use: "button·metadata" },
  { token: "--sys-icon-md", value: "20px", use: "navigation·field affordance" },
  { token: "--sys-icon-lg", value: "24px", use: "empty state·feature marker" },
] as const

export const layoutStandards = [
  { token: "--sys-container-max", value: "100rem / 1600px", use: "wide 화면의 외곽선" },
  { token: "--sys-gutter", value: "clamp(1.25rem, 4vw, 4.5rem)", use: "20–72px responsive page inset" },
  { token: "--sys-reading-max", value: "46rem / 736px", use: "긴 본문 최대 폭" },
  { token: "--sys-grid-columns", value: "12", use: "desktop composition" },
  { token: "--sys-section-space", value: "clamp(6rem, 11vw, 10rem)", use: "96–160px section rhythm" },
  { token: "--sys-navigation-height", value: "4rem / 64px", use: "global navigation" },
] as const

export const breakpointStandards = [
  { name: "Compact", range: "320–639px", behavior: "1열, rail→horizontal index, table horizontal scroll" },
  { name: "Small", range: "640–767px", behavior: "2열 허용, primary action full-width 해제" },
  { name: "Medium", range: "768–1023px", behavior: "navigation 확장, secondary rail 조건부 표시" },
  { name: "Large", range: "1024–1279px", behavior: "12열 grid, 2–3열 composition" },
  { name: "Wide", range: "1280px+", behavior: "100rem container, reading width 유지, 외곽 여백만 확장" },
] as const

export const motionStandards = [
  { name: "Instant", token: "--sys-motion-instant", duration: "100ms", use: "focus ring·immediate acknowledgement", level: "Core" },
  { name: "Fast", token: "--sys-motion-fast", duration: "160ms", use: "hover·compact feedback", level: "Core" },
  { name: "State", token: "--sys-motion-state", duration: "260ms", use: "selection·filter·result change", level: "Core" },
  { name: "Layout", token: "--sys-motion-layout", duration: "420ms", use: "panel·nearby layout transition", level: "Conditional" },
  { name: "Enter / Exit", token: "--sys-motion-enter / --sys-motion-exit", duration: "520ms / 210ms", use: "entrance보다 exit를 짧게", level: "Core" },
  { name: "Scene", token: "--sys-motion-scene", duration: "760ms", use: "Home hero의 한 번뿐인 장면", level: "Local" },
] as const

export const interactionStandards = [
  { state: "Hover", visual: "fill 또는 rule의 대비를 한 단계 높임", timing: "160ms", access: "필수 정보는 hover에만 두지 않음" },
  { state: "Press", visual: "translateY(1px) · popup trigger 제외", timing: "160ms fast transition", access: "shadcn Button 기본 동작; reduced motion에서는 transform 제거" },
  { state: "Focus", visual: "단일 2px outline + 2px offset · 복합 필드 3px ring", timing: "즉시", access: ":focus-visible; surface별 --ring 매핑" },
  { state: "Disabled", visual: "크기는 유지하고 대비를 낮춤", timing: "없음", access: "disabled 또는 이유가 있는 aria-disabled" },
  { state: "Loading", visual: "label 폭과 control 위치 유지", timing: "작업 중", access: "aria-busy와 구체적인 진행 문구" },
  { state: "Empty", visual: "기존 결과 영역을 유지", timing: "없음", access: "빈 이유와 다음 행동" },
  { state: "Error", visual: "원인 가까이에 Danger 역할 사용", timing: "없음", access: "수정 또는 재시도 방법" },
  { state: "Cursor", visual: "pointer·text·not-allowed·wait·grab·resize", timing: "즉시", access: "커서만으로 상태를 전달하지 않음" },
] as const
