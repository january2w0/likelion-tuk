
---
version: alpha
name: LikeLion TUK
description: 멋쟁이사자처럼 한국공학대학교 IT 창업 동아리 웹사이트. 깊은 다크 캔버스 위에 감귤색(Mandarin Orange) primary와 깊은 하늘색(Deep Sky Blue) secondary가 듀얼 액센트로 작동한다. 글래스모피즘 카드, oklab 그라데이션, 미세한 glow 효과가 분위기를 만들고, Pretendard + Geist 폰트 스택이 한글과 영문을 모두 커버한다. 다크 모드 전용.

colors:
  background: "oklch(0.1 0.01 260)"
  foreground: "oklch(0.95 0 0)"
  card: "oklch(0.15 0.01 260)"
  card-foreground: "oklch(0.95 0 0)"
  popover: "oklch(0.12 0.01 260)"
  popover-foreground: "oklch(0.95 0 0)"
  primary: "oklch(0.75 0.20 55)"
  primary-foreground: "oklch(0.1 0 0)"
  secondary: "oklch(0.68 0.18 225)"
  secondary-foreground: "oklch(0.1 0 0)"
  muted: "oklch(0.2 0.01 260)"
  muted-foreground: "oklch(0.65 0 0)"
  accent: "oklch(0.2 0.02 260)"
  accent-foreground: "oklch(0.95 0 0)"
  destructive: "oklch(0.577 0.245 27.325)"
  destructive-foreground: "oklch(0.95 0 0)"
  border: "oklch(0.25 0.01 260)"
  input: "oklch(0.2 0.01 260)"
  ring: "oklch(0.75 0.20 55)"
  track-design: "oklch(0.68 0.22 350)"
  track-design-end: "oklch(0.62 0.22 12)"
  track-frontend-end: "oklch(0.78 0.17 80)"
  track-backend-end: "oklch(0.68 0.17 155)"

typography:
  font-sans:
    fontFamily: "'Pretendard', 'Geist', system-ui, sans-serif"
    description: "본문 및 UI 전반. 한글은 Pretendard, 라틴은 Geist가 커버."
  font-mono:
    fontFamily: "'Geist Mono', monospace"
    description: "코드 블록, 기술 태그 등."
  hero-display:
    fontSize: "text-4xl sm:text-5xl md:text-7xl"
    fontWeight: 700
    letterSpacing: tight
  section-title:
    fontSize: "text-3xl sm:text-4xl"
    fontWeight: 700
  title-lg:
    fontSize: "text-xl"
    fontWeight: 700
  title-md:
    fontSize: "text-lg"
    fontWeight: 600
  body-md:
    fontSize: "text-sm"
    fontWeight: 400
    lineHeight: relaxed
  caption:
    fontSize: "text-xs"
    fontWeight: 500

rounded:
  sm: "calc(0.75rem - 4px)"
  md: "calc(0.75rem - 2px)"
  lg: "0.75rem"
  xl: "calc(0.75rem + 4px)"
  2xl: "1rem"
  3xl: "1.5rem"
  full: "9999px"

spacing:
  base: "Tailwind 기본 4px 단위"
  section-y: "py-24"
  container: "container mx-auto px-4"
  card-padding: "p-6"
  card-padding-lg: "p-8"
  gap-grid: "gap-6"
  gap-grid-lg: "gap-8"

utilities:
  glass:
    description: "반투명 글래스모피즘 카드"
    className: "bg-card/60 backdrop-blur-xl border border-border/50"
  glass-strong:
    description: "불투명도 높은 글래스 (네비게이션 등)"
    className: "bg-card/80 backdrop-blur-2xl border border-border/60"
  gradient-text:
    description: "primary→secondary oklab 그라데이션 텍스트"
    css: "linear-gradient(to right in oklab, var(--primary), var(--secondary))"
  gradient-border:
    description: "primary→secondary 그라데이션 보더 (::before 의사요소)"
    css: "linear-gradient(135deg in oklab, primary, secondary)"
  glow-orange:
    description: "primary 색상 기반 은은한 발광"
    css: "box-shadow: 0 0 40px oklch(0.75 0.20 55 / 0.3)"
  glow-aqua:
    description: "secondary 색상 기반 은은한 발광"
    css: "box-shadow: 0 0 40px oklch(0.68 0.18 225 / 0.3)"

components:
  button-primary:
    base: "shadcn Button (default variant)"
    gradient: "bg-gradient-to-r from-primary to-secondary"
    textColor: "text-primary-foreground"
    glow: "glow-orange"
    usage: "CTA 버튼 (지원하기, 확인 등)"
  button-outline:
    base: "shadcn Button (outline variant)"
    surface: "glass border-border/50"
    usage: "보조 CTA (프로젝트 둘러보기 등)"
  button-ghost:
    base: "shadcn Button (ghost variant)"
    usage: "인라인 텍스트 액션 (전체 보기, 커리큘럼 보기)"
  badge-cohort:
    base: "shadcn Badge (default variant)"
    gradient: "bg-gradient-to-r from-primary to-secondary text-primary-foreground"
    usage: "기수 라벨 (12기, 11기)"
  badge-tech:
    base: "shadcn Badge (outline variant)"
    rounded: "rounded-full"
    usage: "기술 스택 태그 (React, Next.js 등)"
  card-glass:
    surface: "glass (rounded-2xl)"
    hover: "hover:glow-orange"
    usage: "피처 카드, 팀원 카드, 프로젝트 카드"
  card-glass-gradient:
    surface: "glass gradient-border (rounded-3xl)"
    usage: "강조 인용문, 비전 카드"
  avatar-member:
    base: "shadcn Avatar + AvatarFallback"
    size: "size-14"
    fallback: "bg-gradient-to-br from-primary/20 to-secondary/20"
    usage: "운영진 프로필"
  empty-state:
    base: "shadcn Empty + EmptyHeader + EmptyMedia + EmptyTitle + EmptyDescription"
    usage: "필터 결과 없음 등 빈 상태"
  nav-top:
    surface-scrolled: "glass-strong"
    surface-top: "bg-transparent"
    height: "py-3 ~ py-5"
    logo: "size-10 rounded-lg gradient from-primary to-secondary"
  footer:
    surface: "bg-card/30 border-t border-border/50"
    topAccent: "gradient from-transparent via-primary/50 to-transparent"
---
## Overview

멋쟁이사자처럼 한국공학대학교(LikeLion TUK) 웹사이트는 **깊은 다크 캔버스** 위에 두 가지 액센트 컬러가 조화를 이루는 디자인 시스템을 사용한다.

- **Primary — 감귤색(Mandarin Orange)** `oklch(0.75 0.20 55)`: 주요 CTA, 브랜드 로고, 호버 효과, glow에 사용
- **Secondary — 깊은 하늘색(Deep Sky Blue)** `oklch(0.68 0.18 225)`: 그라데이션의 종착점, 보조 액센트, 소셜 링크 호버에 사용

이 두 색상은 단독으로도 쓰이지만, **oklab 색공간 그라데이션**으로 결합될 때 가장 큰 브랜드 임팩트를 만든다. oklab 보간을 사용하면 오렌지→블루 전환 시 탁한 초록빛 없이 자연스러운 퍼플/마젠타 중간톤이 생긴다.

**Key Characteristics:**

- **다크 모드 전용**: 라이트 모드 없음. `{colors.background}` — 한 단계 위에 `{colors.card}` 표면이 올라간다.
- **글래스모피즘**: 카드와 네비게이션에 `backdrop-blur`와 반투명 배경을 사용하여 깊이감을 표현한다.
- **듀얼 액센트 그라데이션**: `gradient-text`, `gradient-border`, CTA 버튼 모두 primary→secondary oklab 그라데이션을 사용한다.
- **Glow 효과**: 호버 시 `glow-orange` 또는 `glow-aqua`로 은은한 발광 효과를 준다.
- **한글 우선 타이포그래피**: Pretendard(한글) + Geist(영문) 듀얼 폰트 스택.
- **shadcn/ui 기반**: 모든 기초 컴포넌트는 shadcn/ui에서 가져와 CSS 변수로 테마를 입힌다. 커스텀 컴포넌트를 새로 만들지 않는다.

## Colors

### Brand Accent

- **Primary — Mandarin Orange** (`{colors.primary}` — `oklch(0.75 0.20 55)`): 쌩 주황이 아닌 노란빛이 살짝 도는 감귤색. CTA 버튼 배경, 로고 그라데이션 시작점, 활성 네비게이션 링크, glow-orange, 포커스 링에 사용.
- **Secondary — Deep Sky Blue** (`{colors.secondary}` — `oklch(0.68 0.18 225)`): 아쿠아보다 깊고 차분한 하늘색. 그라데이션 종착점, 인스타그램 호버, glow-aqua에 사용.

### Surface

다크 모드 전용으로 3단계 표면 계층을 가진다:

- **Background** (`{colors.background}` — `oklch(0.1 0.01 260)`): 페이지 바닥. 순수 검정이 아닌 약간의 블루 틴트.
- **Card** (`{colors.card}` — `oklch(0.15 0.01 260)`): 글래스 카드의 베이스. `/60` 또는 `/80` 알파로 사용.
- **Muted** (`{colors.muted}` — `oklch(0.2 0.01 260)`): 태그 배경, 입력 필드 배경.

### Text

- **Foreground** (`{colors.foreground}` — `oklch(0.95 0 0)`): 주요 텍스트. 순백이 아닌 약간 부드러운 흰색.
- **Muted Foreground** (`{colors.muted-foreground}` — `oklch(0.65 0 0)`): 보조 텍스트, 설명문, 네비게이션 비활성 링크.

### Border & Input

- **Border** (`{colors.border}` — `oklch(0.25 0.01 260)`): 글래스 카드 테두리에 `/50` 알파로 사용.
- **Input** (`{colors.input}` — `oklch(0.2 0.01 260)`): 폼 입력 배경.

### Track Accent

트랙별 고유 그라데이션 색상. `globals.css`에서 CSS 변수로 관리:

- **기획/디자인**: `{colors.track-design}` → `{colors.track-design-end}` (핑크~로즈)
- **프론트엔드**: `{colors.primary}` → `{colors.track-frontend-end}` (감귤~앰버)
- **백엔드**: `{colors.secondary}` → `{colors.track-backend-end}` (하늘~에메랄드)

### Semantic

- **Destructive** (`{colors.destructive}` — `oklch(0.577 0.245 27.325)`): 삭제, 에러 상태.

## Typography

### Font Stack

- **Sans**: `Pretendard` → `Geist` → `system-ui` → `sans-serif`. Pretendard가 한글을 담당하고, Geist가 라틴 글자를 커버한다. `@fontsource/pretendard`에서 400, 500, 600, 700 웨이트를 로드.
- **Mono**: `Geist Mono` → `monospace`. 코드 블록에 사용.

### Hierarchy

| Role          | Size                           | Weight | Use                            |
| ------------- | ------------------------------ | ------ | ------------------------------ |
| hero-display  | `text-4xl` ~ `md:text-7xl` | 700    | 홈페이지 h1                    |
| section-title | `text-3xl` ~ `sm:text-4xl` | 700    | 각 섹션 제목                   |
| title-lg      | `text-xl`                    | 700    | 카드 제목, 프로젝트 이름       |
| title-md      | `text-lg`                    | 600    | 팀원 이름, 서브 타이틀         |
| body-md       | `text-sm`                    | 400    | 본문, 설명문, 네비게이션       |
| caption       | `text-xs`                    | 500    | 기수 라벨, 메타 정보           |
| button        | `text-sm`                    | 600    | 버튼 라벨 (shadcn Button 내장) |

### Principles

- 섹션 제목에서 핵심 키워드 하나에만 `gradient-text`를 적용한다: "학습 **트랙**", "대표 **프로젝트**", "연간 **로드맵**"
- `text-balance`를 히어로 헤드라인에 적용하여 줄바꿈을 균형 있게 만든다.

## Layout

### Spacing System

- **Base unit**: Tailwind 기본 4px 단위.
- **Section padding**: `py-24` (96px) — 각 홈페이지 섹션 사이의 수직 간격.
- **Container**: `container mx-auto px-4` — 최대 너비 제한 + 좌우 패딩.
- **Card padding**: `p-6` (일반), `p-8` (트랙 카드 등 큰 카드).
- **Grid gap**: `gap-6` (일반), `gap-8` (트랙 그리드 등).

### Grid

- **Features**: `grid sm:grid-cols-2 lg:grid-cols-4 gap-6` (4-up)
- **Tracks**: `grid md:grid-cols-3 gap-8` (3-up)
- **Projects**: `grid sm:grid-cols-2 lg:grid-cols-3 gap-6` (3-up) 또는 `lg:grid-cols-4` (4-up preview)
- **Team**: `grid sm:grid-cols-2 lg:grid-cols-3 gap-6` (3-up)

## Elevation & Depth

| Level           | Treatment                                         | Use                           |
| --------------- | ------------------------------------------------- | ----------------------------- |
| Flat            | `bg-transparent`                                | 섹션 배경, 타임라인 카드 내부 |
| Glass           | `bg-card/60 backdrop-blur-xl border-border/50`  | 대부분의 카드, 모바일 메뉴    |
| Glass Strong    | `bg-card/80 backdrop-blur-2xl border-border/60` | 스크롤된 네비게이션           |
| Gradient Border | `::before` 의사요소로 oklab 그라데이션          | 비전 카드, 강조 컨테이너      |
| Glow            | `box-shadow: 0 0 40px color/0.3`                | 카드 호버, CTA 버튼           |
| Gradient Orb    | `bg-primary/20 blur-3xl size-96`                | 히어로 배경 장식              |

글래스모피즘이 이 시스템의 핵심 깊이 표현 방식이다. 드롭 섀도우는 사용하지 않는다.

## Shapes

### Border Radius

| Token            | Value   | Use                                      |
| ---------------- | ------- | ---------------------------------------- |
| `rounded-md`   | ~10px   | 버튼, 입력 필드                          |
| `rounded-lg`   | 0.75rem | 기본 카드, 로고, 네비게이션 링크         |
| `rounded-xl`   | ~16px   | 모바일 메뉴                              |
| `rounded-2xl`  | 1rem    | 대부분의 콘텐츠 카드                     |
| `rounded-3xl`  | 1.5rem  | 트랙 카드, 비전 카드                     |
| `rounded-full` | 9999px  | 뱃지(pill), 글래스 뱃지, 타임라인 아이콘 |

## Components

shadcn/ui 기반. 커스텀 UI 컴포넌트는 만들지 않고, shadcn variant + CSS 변수 + 유틸리티 클래스로 스타일링한다.

### Buttons

- **Primary CTA**: `Button` (default) + `bg-gradient-to-r from-primary to-secondary text-primary-foreground glow-orange`. 지원하기, 확인 등 최우선 액션.
- **Outline CTA**: `Button variant="outline"` + `glass border-border/50`. 보조 액션 (프로젝트 둘러보기).
- **Ghost**: `Button variant="ghost"`. 인라인 텍스트 액션 (전체 보기, 커리큘럼 보기). `ArrowRight` 아이콘과 함께 사용, `data-icon="inline-end"`.
- **Filter**: `Button variant="default"` (활성) 또는 `variant="outline"` + `glass` (비활성). 기수 필터 등.

### Badges

- **기수 뱃지**: `Badge` (default) + `bg-gradient-to-r from-primary to-secondary text-primary-foreground`. 프로젝트 카드 우상단.
- **기술 태그**: `Badge variant="outline" className="rounded-full"`. 기술 스택 라벨.
- **기수 라벨 (인라인)**: `Badge variant="outline" className="rounded-full"`. 팀원 카드 내 기수 표시.

### Cards

- **Glass Card**: `rounded-2xl glass hover:glow-orange transition-all duration-300`. 피처, 프로젝트, 팀원 카드.
- **Track Card**: `rounded-3xl glass` + 상단 `h-1 bg-gradient-to-r {track.gradient}` 컬러 바. 트랙별 그라데이션 아이콘.
- **Vision Card**: `rounded-3xl glass gradient-border`. 블록인용문 강조용.
- **Timeline Card**: `rounded-2xl glass hover:glow-orange`. 로드맵 카드.

### Navigation

- **Top Nav**: 스크롤 전 `bg-transparent py-5`, 스크롤 후 `glass-strong py-3`. 로고는 `size-10 rounded-lg bg-gradient-to-br from-primary to-secondary`. 활성 링크에 `text-primary` + 하단 그라데이션 인디케이터.
- **Mobile Menu**: `glass-strong rounded-xl` 드롭다운. `animate-in fade-in slide-in-from-top-2`.

### Footer

- **Surface**: `bg-card/30 border-t border-border/50`. 상단에 `h-px gradient from-transparent via-primary/50 to-transparent` 장식선.
- **Social Links**: `size-10 rounded-lg glass` 아이콘 버튼. 카카오는 `hover:text-primary hover:glow-orange`, 인스타는 `hover:text-secondary hover:glow-aqua`.

### Empty State

- `Empty` + `EmptyHeader` + `EmptyMedia variant="icon"` + `EmptyTitle` + `EmptyDescription`. 필터 결과 없음 등에 사용.

## Hero Section

- **Canvas particles**: 50개 파티클이 primary/secondary 색상으로 떠다님 (oklch with alpha).
- **Gradient orbs**: `size-96 bg-primary/20 blur-3xl` 와 `bg-secondary/20 blur-3xl` 두 개가 좌상단/우하단에 배치.
- **Glass badge**: `rounded-full glass` 안에 Sparkles 아이콘 + 모집 안내.
- **Stats**: 3열 그리드, 숫자에 `gradient-text` 적용.
- **Scroll indicator**: `animate-bounce` 스크롤 유도 마우스 아이콘.

## Gradient System

이 디자인의 핵심. 모든 그라데이션은 `in oklab` 색공간 보간을 사용한다.

- **텍스트**: `gradient-text` 유틸리티. `linear-gradient(to right in oklab, primary, secondary)`.
- **보더**: `gradient-border` 유틸리티. `::before` 의사요소 + `mask-composite: exclude`.
- **CTA 버튼**: `bg-gradient-to-r from-primary to-secondary`.
- **트랙 바/아이콘**: `bg-gradient-to-r {track.gradient}` 또는 `bg-gradient-to-br {track.gradient}`.
- **배경 장식**: `bg-gradient-to-b from-transparent via-card/30 to-transparent`.

> oklch는 색상환을 따라 돌아 오렌지→블루 사이에 초록이 끼지만, oklab은 직선으로 가로질러 자연스러운 퍼플/마젠타 중간톤을 만든다.

## Do's and Don'ts

### Do

- shadcn 컴포넌트의 `variant` prop을 먼저 사용하고, 부족할 때만 `className`으로 레이아웃을 추가한다.
- 색상은 반드시 시맨틱 토큰(`bg-primary`, `text-muted-foreground`)을 사용한다.
- 아이콘은 Button 내부에서 `data-icon="inline-start"` 또는 `data-icon="inline-end"`를 사용한다.
- 기술 태그에는 `Badge variant="outline"`을 사용한다. 커스텀 `<span>`을 만들지 않는다.
- 동적 className에는 `cn()` 유틸리티를 사용한다.
- 동일 크기일 때 `size-*`를 사용한다 (`w-10 h-10` 대신 `size-10`).
- 간격에는 `gap-*`를 사용한다 (`space-y-*` 대신 `flex flex-col gap-*`).

### Don't

- 하드코딩된 Tailwind 색상(`bg-pink-500`, `text-emerald-600`)을 사용하지 않는다. CSS 변수를 추가한다.
- `space-x-*` / `space-y-*`를 사용하지 않는다.
- Button 내부 아이콘에 `h-4 w-4`, `ml-2` 등 사이징/마진을 직접 넣지 않는다.
- 라이트 모드를 추가하지 않는다 (현재 다크 전용).
- 드롭 섀도우를 사용하지 않는다. 깊이감은 글래스모피즘과 glow로 표현한다.
- gradient-text를 문단 전체에 적용하지 않는다. 섹션 제목의 키워드 하나에만 적용한다.

## Responsive Behavior

### Breakpoints

| Name    | Width          | Key Changes                                   |
| ------- | -------------- | --------------------------------------------- |
| Mobile  | < 640px (sm)   | 히어로`text-4xl`, 그리드 1열, 타임라인 세로 |
| Tablet  | 640-768px (md) | 그리드 2열, 타임라인 지그재그 시작            |
| Desktop | 768px+ (lg)    | 그리드 3~4열, 타임라인 완전 지그재그          |

### Collapsing

- Top nav: md 미만에서 햄버거 메뉴 → glass-strong 드롭다운.
- Features grid: `sm:grid-cols-2 lg:grid-cols-4`.
- Projects grid: `sm:grid-cols-2 lg:grid-cols-3` (또는 `lg:grid-cols-4`).
- Timeline: md 미만에서 세로 스택, md 이상에서 좌우 지그재그.

## Iteration Guide

1. 색상을 변경할 때는 `globals.css`의 `:root` CSS 변수만 수정한다. 컴포넌트 코드를 건드리지 않는다.
2. 새 트랙 색상을 추가할 때는 `:root`에 변수 추가 → `@theme inline`에 매핑 추가 → 데이터 배열에 항목 추가.
3. 새 컴포넌트는 먼저 `npx shadcn@latest search`로 기존 컴포넌트를 찾고, 없을 때만 커스텀으로 만든다.
4. 그라데이션은 항상 `in oklab` 보간을 사용한다.
5. 유틸리티 클래스(`glass`, `gradient-text`, `glow-orange`)는 `globals.css`의 `@layer utilities`에서 관리한다.

## Known Gaps

- 애니메이션/트랜지션 타이밍이 문서화되지 않음 (현재 `duration-300`, `duration-500`, `duration-700` 혼용).
- 폼 검증 상태(에러, 성공)의 시각적 처리가 미정의.
- 라이트 모드 토글 지원 여부 미결정.
- 차트/데이터 시각화 컴포넌트 스타일 가이드 부재.
- 캔버스 파티클 색상이 CSS 변수와 직접 연동되지 않음 (상수로 분리).
