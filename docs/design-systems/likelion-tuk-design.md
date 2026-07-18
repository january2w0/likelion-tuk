---
version: alpha
name: LIKELION-TUK-design-system
description: |
  LIKELION TUK 웹사이트를 위한 전용 디자인 시스템. 기본 방향은 "Midnight Ice Product"이고, 라이트 모드는 문서/본문형 화면을 위한 "Signal Ice Manual"이다. NVIDIA식 two-mode surface 원칙을 참고하되, 색상 정체성은 aqua/sky 한 계열로 제한한다. 기본 런타임은 짙은 배경 위에 차가운 aqua action을 얹고, 라이트 모드는 밝은 제품 매뉴얼처럼 프로젝트와 문서를 검수할 때 사용한다. 검은 배경 위에 더 깊은 검정 카드를 반복해서 쌓는 방식, pill badge 남발, gradient headline, glass/elevation 반복은 금지한다.
tokenSource: "_data/tokens.ts"
tokenSourceRule: "코드와 specimen은 tokens.ts를 기준으로 삼고 이 문서는 설명과 결정 기록만 유지한다."

colors:
  mode-default: "dark"
  page-bg: "#f2fcff"
  page-bg-dark: "#01060b"
  page-bg-top: "#f8fdff"
  page-bg-top-dark: "#06141d"
  page-bg-bottom: "#eaf6fb"
  page-bg-bottom-dark: "#01060b"
  surface-base: "#fcffff"
  surface-base-dark: "#030e15"
  surface-elevated: "#ffffff"
  surface-elevated-dark: "#041119"
  surface-inset: "#ecf5f8"
  surface-inset-dark: "#091820"
  surface-hover: "#c9f5fa"
  surface-hover-dark: "#002230"
  surface-modal: "#f8fafc"
  surface-modal-dark: "#041119"
  border-subtle: "oklch(0.88 0.018 220 / 0.70)"
  border-subtle-dark: "oklch(0.30 0.036 230 / 0.70)"
  border-base: "oklch(0.88 0.018 220)"
  border-base-dark: "oklch(0.30 0.036 230)"
  border-strong: "oklch(0.63 0.18 235 / 0.30)"
  border-strong-dark: "oklch(0.72 0.16 232 / 0.34)"
  foreground: "oklch(0.20 0.035 232)"
  foreground-dark: "oklch(0.96 0.008 220)"
  muted-foreground: "oklch(0.48 0.035 225)"
  muted-foreground-dark: "oklch(0.74 0.035 220)"
  faint-foreground: "oklch(0.48 0.035 225 / 0.68)"
  faint-foreground-dark: "oklch(0.74 0.035 220 / 0.68)"
  primary: "oklch(0.63 0.18 235)"
  primary-dark-mode: "oklch(0.72 0.16 232)"
  primary-hex: "#0096e5"
  primary-dark-mode-hex: "#00b4f7"
  secondary: "oklch(0.94 0.045 205)"
  secondary-dark-mode: "oklch(0.82 0.08 205)"
  secondary-hex: "#c9f5fa"
  secondary-dark-mode-hex: "#83d4dd"
  signal-ice: "#c9f5fa"
  signal-ice-dark: "#83d4dd"
  process-cyan: "#3dc6d4"
  process-cyan-dark: "#00b3c2"
  deep-sky: "#00538a"
  deep-sky-dark: "#0085bc"
  command-navy: "#002c42"
  command-navy-dark: "#003e5a"
  warning: "oklch(0.63 0.15 75)"
  warning-dark: "oklch(0.80 0.15 80)"
  destructive: "oklch(0.577 0.245 27.325)"
  success: "oklch(0.48 0.14 155)"
  success-dark: "oklch(0.76 0.14 155)"
  selected-text-bg: "oklch(0.63 0.18 235 / 0.18)"
  mesh-base: "#f2fcff"
  mesh-ice: "oklch(0.94 0.045 205 / 0.86)"
  mesh-action: "oklch(0.63 0.18 235 / 0.30)"
  mesh-process: "oklch(0.76 0.115 205 / 0.44)"
  mesh-deep: "oklch(0.42 0.13 238 / 0.22)"
  mesh-command: "oklch(0.27 0.07 230 / 0.14)"

typography:
  hero-display:
    fontFamily: "Pretendard, Geist, system-ui, sans-serif"
    fontSize: "56px desktop / 36px mobile"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: 0
    use: "홈 첫 화면의 대표 문장. 한 viewport에 한 번만 허용."
  section-title:
    fontFamily: "Pretendard, Geist, system-ui, sans-serif"
    fontSize: "28px desktop / 24px mobile"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0
    use: "주요 섹션 제목."
  card-title:
    fontFamily: "Pretendard, Geist, system-ui, sans-serif"
    fontSize: "18px-20px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0
    use: "프로젝트, 멤버, 아카이브 카드 제목."
  body-md:
    fontFamily: "Pretendard, Geist, system-ui, sans-serif"
    fontSize: "14px-16px"
    fontWeight: 400
    lineHeight: 1.67
    letterSpacing: 0
    use: "본문, 카드 설명, 긴 한국어 문장."
  body-strong:
    fontFamily: "Pretendard, Geist, system-ui, sans-serif"
    fontSize: "14px-16px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
    use: "라벨, 강조 본문, compact heading."
  caption:
    fontFamily: "Pretendard, Geist, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0
    use: "메타데이터, 상태 설명, 카드 보조 정보."
  mono-caption:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "10px-12px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
    use: "토큰명, 코드, 경로, 기술 라벨. 장식용 남발 금지."

rounded:
  sm: "2px"
  md: "4px"
  lg: "6px"
  xl: "10px"
  pill: "deprecated; keep class names only"
  full: "9999px"

spacing:
  xxs: "2px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
  section: "64px desktop / 48px tablet / 40px mobile"

motion:
  duration-instant: "100ms"
  duration-fast: "160ms"
  duration-normal: "260ms"
  duration-slow: "420ms"
  duration-enter: "520ms"
  duration-exit: "210ms"
  ease-default: "cubic-bezier(0.25, 0.1, 0.25, 1)"
  ease-spring: "cubic-bezier(0.22, 1, 0.36, 1)"
  ease-decel: "cubic-bezier(0, 0, 0.2, 1)"
  ease-accel: "cubic-bezier(0.4, 0, 1, 1)"
  press-scale: "0.97"
  hover-lift-y: "-1.5px"
  hover-scale-media: "1.015-1.02"

elevation:
  flat:
    shadow: "none"
    use: "page background, full-width band"
  hairline:
    shadow: "inset 0 0 0 1px rgba(255,255,255,0.055), 0 1px 1px rgba(0,0,0,0.08)"
    use: "base card, token table, catalog card"
  subtle:
    shadow: "inset ring + 0 2px 4px rgba(0,0,0,0.08) + 0 8px 8px -8px rgba(0,0,0,0.10)"
    use: "project card, feature card, dashboard KPI"
  float:
    shadow: "inset ring + 0 8px 16px -4px rgba(0,0,0,0.12)"
    use: "featured card, selected archive card"
  modal:
    shadow: "inset ring + 0 8px 16px -4px rgba(0,0,0,0.12) + 0 24px 32px -8px rgba(0,0,0,0.16)"
    use: "dialog, image modal, dropdown"

components:
  page-background:
    className: ".ds-page-bg"
    backgroundColor: "{colors.page-bg}"
    backgroundImage: "charcoal vertical gradient + one faint top cyan radial"
    rule: "No grid background, no decorative orbs, no repeated mesh."
  base-surface:
    className: ".ds-surface"
    backgroundColor: "{colors.surface-base}"
    borderColor: "{colors.border-subtle}"
    rounded: "{rounded.lg}"
    elevation: "{elevation.hairline}"
    padding: "{spacing.xl}"
  inset-panel:
    className: ".ds-inset-panel"
    backgroundColor: "{colors.surface-inset}"
    borderColor: "{colors.border-subtle}"
    rounded: "{rounded.lg}"
    use: "metadata rows, table inner panels, compact nested content"
  token-badge:
    className: ".ds-token-badge"
    backgroundColor: "rgba(255,255,255,0.052)"
    borderColor: "{colors.border-strong}"
    typography: "{typography.mono-caption}"
    rounded: "{rounded.sm}"
  corner-signal:
    className: ".ds-corner-mark"
    color: "{colors.primary}"
    rule: "NVIDIA의 corner square를 LIKELION TUK식 hairline signal로 변형. 모든 카드에 붙이지 않는다."
  premium-mesh:
    className: ".bg-premium-mesh"
    backgroundColor: "{colors.mesh-base}"
    role: "signature media surface"
    rule: "대표 CTA, 프로젝트 썸네일, 활동 이미지 placeholder에만 사용. 같은 viewport에서 2개 이상 강하게 반복 금지."
  gradient-text:
    className: ".gradient-text"
    role: "brand keyword only"
    rule: "Hero 또는 브랜드명 한 단어에만 사용. 섹션 제목/카드 제목 반복 금지."
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#031014"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    height: "44px"
    padding: "0 18px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    borderColor: "oklch(0.63 0.18 235 / 0.30)"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    height: "44px"
    padding: "0 18px"
  icon-button:
    backgroundColor: "rgba(255,255,255,0.04)"
    borderColor: "{colors.border-base}"
    rounded: "{rounded.full}"
    size: "36px-44px"
    accessibility: "Icon-only button requires aria-label."
  product-card:
    backgroundColor: "bg-card/80"
    media: "16:9, fixed aspect, real artifact preferred"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    elevation: "{elevation.subtle}"
  member-card:
    backgroundColor: "bg-card/80"
    layout: "avatar + identity + role + quote / responsibility"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  dashboard-card:
    backgroundColor: "bg-card/80"
    layout: "metric, trend, status icon, comparison period"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  archive-session-card:
    backgroundColor: "controlled dark gradient or actual session cover"
    layout: "topic, track, mentor, difficulty, outcome bullets"
    rounded: "{rounded.xl}"
    padding: "{spacing.xxl}"
---

## Research calibration - 2026-06-05

목표는 다른 디자인 시스템이나 커뮤니티 사이트를 복제하는 것이 아니라, 같은 수준의 신뢰도를 만드는 판단 기준을 세우는 것이다. 이전에 확인한 학생 조직 사이트들은 맥락 참고로는 쓸 수 있었지만, 시각 품질 기준으로 삼기에는 약했다. 앞으로 `/design-system`의 품질 기준은 아래 고품질 레퍼런스로만 보정한다.

### Quality bar references

- [Vercel Geist](https://vercel.com/geist/introduction): 디자인 시스템 페이지가 specimen 카탈로그처럼 보여도 완성도가 떨어지지 않는 이유는 sidebar, grid, 토큰 preview, component entry가 모두 같은 밀도와 규칙으로 묶이기 때문이다. LIKELION TUK는 이 수준의 `navigation density`, `hairline grid`, `token hierarchy`를 목표로 하되 Vercel의 흑백 미니멀을 그대로 복제하지 않는다.
- [OpenAI Brand](https://openai.com/brand/): 강한 흑백 대비, 큰 여백, 제한된 굵기, 단정한 문장으로 브랜드 신뢰를 만든다. 우리도 cyan/mesh를 반복하기보다 한국어 문장과 타이포 위계를 절제해서 고급스러움을 만든다.
- [Canva App Design Guidelines](https://www.canva.dev/docs/apps/design-guidelines/principles/): `Great defaults`, `Just simple enough`, `Words are design`을 제품 UI 기준으로 삼는다. 디자인 시스템 specimen의 문구는 내부자용 컴포넌트명이 아니라 실제 사용자가 이해하는 운영 언어여야 한다.
- [Google Antigravity](https://antigravity.google/): 이번 캡처에서는 쿠키/초기 로딩 상태 때문에 시각 기준으로 채택하지 않는다. 다만 AI 개발 도구로서 `agent state`, `review`, `download/action`, `trust`를 제품 IA로 다루는 방향만 조건부 참고한다.

### Community references - selective only

- [Depromeet](https://www.depromeet.com/): 첫 화면의 keyring object처럼 소속 커뮤니티만의 물성을 만드는 방식은 참고 가능하다. 단, 우리 design-system에는 대형 3D hero가 아니라 `실제 산출물`, `세션 자료`, `기수 운영`을 통해 브랜드 물성을 만들어야 한다.
- [Mash-Up](https://www.mash-up.kr/): bold typography와 간결한 브랜드 그래픽은 강하지만, `/design-system`에 그대로 적용하면 showcase 성격이 과해진다. 참고 범위는 `한두 개의 signature graphic rule`로 제한한다.
- [COTATO](https://www.cotato.kr/): 독자적 3D asset과 명확한 orange/black 톤은 기억에 남는다. LIKELION TUK도 사자/학교/기수에서 파생한 ownable asset이 필요하지만, 제품 UI에서는 장식보다 data/artifact 우선 원칙을 유지한다.
- [SOPT Makers](https://makers.sopt.org/)와 [Nexters](https://nexters.co.kr/)는 조직/프로덕트 운영 관점에서 강한 후보지만, 이번 로컬 캡처에서는 상단 visual이 정상 확인되지 않았다. 실제 화면을 안정적으로 확인하기 전까지 시각 기준으로 사용하지 않는다.

### Reference exclusion rules

- CAU LIKELION, 일반 LIKELION 교육몰, UMC, F-Lab, 일부 학교 동아리 사이트는 목적군 비교나 정보 구조 확인에는 쓸 수 있어도 `/design-system` 품질 기준으로 쓰지 않는다.
- Yonsei.likelion, forif, cecom, kucc, tukcbu 등은 실제 화면 품질과 최신 운영 상태가 확인되기 전까지 reference bar에 올리지 않는다.
- 낮은 품질의 학생 조직 사이트를 “비슷한 목적”이라는 이유만으로 참고하지 않는다. 디자인 기준은 Vercel/OpenAI/Canva 수준에서 정하고, 커뮤니티 사이트는 LIKELION TUK가 피해야 할 cliché와 채택 가능한 맥락을 구분하는 용도로만 사용한다.

### Product direction

`/design-system`의 새 방향은 **Midnight Ice Product, Student Club Soul**이다. 체계는 기업 디자인 시스템처럼 엄격해야 하지만, 인상은 회사 SaaS가 아니라 한국공학대학교 학생들이 실제로 운영하는 개발 동아리여야 한다. 기본값은 짙은 dark canvas이며, light canvas는 문서/본문/검수 화면에서만 선택적으로 쓴다. 기존 홈의 중심 브랜드 컬러, 중앙 hero lockup, WebGL wave 배경, 전체 section 배치는 유지한다. 고도화는 구조 교체가 아니라 `타이포 굵기`, `surface 대비`, `artifact 구체성`, `상태 문구`, `모바일 줄바꿈`, `hover/focus 디테일`을 다듬는 방식으로 진행한다.

### Home screen quality bar

홈 첫 화면은 [Google Antigravity](https://antigravity.google/)처럼 첫 viewport에서 자신감과 완성도가 보여야 한다. 여기서 참고할 것은 Google의 색상이나 레이아웃 복제가 아니라, `대표 문장이 즉시 읽히는 구성`, `배경 효과와 foreground의 레이어 정리`, `artifact/review/action이 읽히는 정보 구조`, `넓은 여백과 정교한 surface contrast`다.

LIKELION TUK 홈은 기업용 command center로 바꾸지 않는다. 기존의 어두운 배경, 파도 메쉬, 중앙 타이포그래피, 멋사 한국공학대 lockup은 브랜드 자산으로 보존한다. 다만 첫 화면 안에 `14기 모집`, `정규 세션`, `팀 프로젝트`, `데모데이` 같은 학생 동아리의 실제 단서가 보조 정보로 정리되어야 한다. wave가 단순 장식처럼 보이지 않도록 scroll opacity, foreground contrast, signal chip, CTA rhythm을 같이 검수한다.

홈 specimen은 다음 원칙을 따른다.

1. 첫 화면은 specimen 장식보다 실제 홈처럼 보여야 한다. 기존 중앙 lockup과 wave 배경을 유지한 상태에서 모집/세션/프로젝트/데모데이 단서가 연결된다.
2. Wave 효과는 삭제하지 않는다. 대신 foreground 글자와 겹치지 않도록 opacity, horizon line, glow 위치, mobile height를 조정한다.
3. 문구는 학생 동아리의 언어를 쓴다. `launch`, `quality bar`, `brand-media`보다 `14기 모집`, `세션 자료`, `프로젝트 전시`, `운영진 위키`가 우선이다.
4. Visual polish는 디테일에서 만든다. hairline, shadow, fixed aspect ratio, 줄바꿈, CTA hierarchy, mobile fallback을 직접 검수한다.
5. Home은 필요한 곳에서만 화려하다. 첫 viewport의 signature scene만 강하게 만들고, 이후 활동/프로젝트/자료 섹션은 artifact 중심으로 차분하게 이어간다.

### Detail rules to remove AI smell

1. Specimen copy는 내부 컴포넌트명보다 사용자가 보는 한국어를 우선한다. `ProjectCard`, `Quality Bar`, `brand-media` 같은 말은 token 영역에만 남긴다.
2. Project/Archive 썸네일은 mesh fallback 대신 실제 산출물처럼 보이는 browser frame, session packet, record viewer를 사용한다.
3. Wiki는 card showcase가 아니라 directory database로 시작한다. 필터, 권한, OT, 마지막 수정일, 행 hover, 빈/오류 상태가 있어야 한다.
4. Dashboard는 KPI 숫자만 두지 않는다. period, comparison, trend, loading, empty, error state를 같은 panel 안에서 보여준다.
5. Action Sky는 action/focus/active에만 쓴다. dark에서는 명도를 올린 Action Sky를 쓰고, light에서는 기존 Signal Ice/Action Sky 값을 유지한다. 완료, 정보, 보조 강조는 같은 aqua/sky ladder 안에서 단계만 낮춘다. destructive만 semantic 예외로 둔다.
6. `font-mono`는 code, URL, 날짜, token, technical value에만 쓴다. 한국어 label과 badge는 Pretendard 500/600으로 유지한다.
7. 큰 제목 weight는 700 이하가 기본이다. `900/black`은 hero brand word를 제외하고 사용하지 않는다.
8. Motion은 open/close, copy success, active tab, row hover, modal focus 같은 상태 설명에만 둔다. Autoplay와 3D showcase는 제품 화면 검수 기준에서 우선순위를 낮춘다.
9. Surface taxonomy는 `Product Card`, `Editorial Detail`, `Data/Admin Panel`, `Docs/Wiki Surface`로 나누고, 같은 border/radius를 쓰더라도 header 위치, density, accent 사용량을 다르게 둔다.
10. Mobile에서는 showcase layout보다 실제 사용 가능한 list/table fallback이 우선이다. timeline, coverflow, modal preview도 작은 화면에서 overflow나 겹침이 없어야 한다.

## Notes

이 문서는 `/design-system` 페이지를 전체 사이트 적용 전 검수 기준으로 쓰기 위한 작업 문서다. 실제 route 적용 전에는 desktop, tablet, mobile 기준으로 background/card contrast, typography wrapping, motion timing, hover/focus states를 다시 확인한다.
