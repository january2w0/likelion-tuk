---
version: v2
name: LikeLion TUK
description: 멋쟁이사자처럼 한국공학대학교 웹사이트. 파란 브랜드 색과 Stage·Workbench·Sheet 세 표면 모드를 사용하고, 각 모드 안에서 기본·강조·보조 단계를 구분한다. 기본 UI는 각진 경계와 명확한 상태를 공유하고, 홈과 프로젝트 쇼케이스는 별도의 타이포그래피·그래픽·모션을 유지한다. 값의 기준은 frontend/tokens.css이며 이 문서는 사용 원칙을 설명한다.

colors:
  background: "var(--background); 표면에 따라 Stage / Workbench / Sheet, 밝은 푸터는 --sys-sheet-bright"
  foreground: "var(--foreground); 표면별 기본 텍스트"
  card: "var(--card)"
  card-foreground: "var(--card-foreground)"
  popover: "var(--popover)"
  popover-foreground: "var(--popover-foreground)"
  primary: "var(--primary); Sheet는 --sys-brand-bold, 어두운 표면은 --sys-action-on-dark"
  primary-foreground: "var(--primary-foreground)"
  secondary: "var(--secondary); --sys-brand-accent 계열의 보조 행동"
  secondary-foreground: "var(--secondary-foreground)"
  muted: "var(--muted)"
  muted-foreground: "var(--muted-foreground)"
  accent: "var(--accent); 표면별 낮은 강조"
  accent-foreground: "var(--accent-foreground)"
  destructive: "var(--destructive); 표면별 위험 상태"
  destructive-foreground: "var(--destructive-foreground)"
  border: "var(--border)"
  input: "var(--input)"
  ring: "var(--ring); focus-visible"
  track-design: "var(--track-design); 기존 트랙 호환 값"
  track-design-end: "var(--track-design-end); 기존 트랙 호환 값"
  track-frontend-end: "var(--track-frontend-end); 기존 트랙 호환 값"
  track-backend-end: "var(--track-backend-end); 기존 트랙 호환 값"

typography:
  font-sans:
    fontFamily: "var(--font-body): Pretendard, Geist, sans-serif"
    description: "한글 우선 본문과 UI. Pretendard가 지원하는 라틴 문자도 Pretendard로 표시된다."
  font-mono:
    fontFamily: "var(--font-mono): Geist Mono, monospace"
    description: "코드, 경로, 기술 식별자."
  hero-display:
    fontSize: "var(--sys-type-display-size)"
    fontWeight: 700
    letterSpacing: "var(--sys-type-display-tracking); 홈의 기존 로컬 변형 허용"
  section-title:
    fontSize: "var(--sys-type-section-size)"
    fontWeight: 700
  title-lg:
    fontSize: "var(--sys-type-title-size)"
    fontWeight: 700
  title-md:
    fontSize: "var(--sys-type-heading-size)"
    fontWeight: 600
  body-md:
    fontSize: "var(--sys-type-body-size)"
    fontWeight: 400
    lineHeight: "var(--sys-type-body-leading)"
  caption:
    fontSize: "var(--sys-type-meta-size)"
    fontWeight: 600

rounded:
  control: "var(--sys-radius-control): 0"
  surface: "var(--sys-radius-surface): 0"
  workbench: "var(--sys-radius-workbench): 0.375rem"
  full: "var(--sys-radius-round): 999rem"

spacing:
  base: "4px 중심; 2px/6px는 미세 간격"
  section-y: "var(--sys-section-space); 홈의 기존 로컬 배치 예외 유지"
  container: "max-width: var(--sys-container-max); padding-inline: var(--sys-gutter)"
  card-padding: "var(--sys-space-6)"
  card-padding-lg: "var(--sys-space-8)"
  gap-grid: "var(--sys-space-6)"
  gap-grid-lg: "var(--sys-space-8)"

utilities:
  glass:
    description: "globals.css의 기존 호환 유틸리티. 새 기본 Card의 표준으로 사용하지 않음."
    className: "glass"
  gradient-text:
    description: "기존 파란 계열 장식 텍스트. 브랜드 구간에 제한."
    className: "gradient-text"
  glow-orange:
    description: "이름이 남은 과거 호환 유틸리티. 현재 오렌지 브랜드를 뜻하지 않으며 새 사용 금지."
    className: "glow-orange"
  glow-aqua:
    description: "기존 장식 호환 유틸리티. 새 기본 UI에는 사용하지 않음."
    className: "glow-aqua"

components:
  button-primary:
    base: "Button variant=default"
    textColor: "var(--primary-foreground)"
    usage: "행동 그룹의 대표 행동"
  button-outline:
    base: "Button variant=outline"
    surface: "투명 배경과 border"
    usage: "보조 행동"
  button-ghost:
    base: "Button variant=ghost"
    usage: "낮은 위계의 도구 행동"
  badge-cohort:
    base: "Badge variant=outline 또는 neutral"
    usage: "기수와 분류"
  badge-tech:
    base: "Badge variant=outline"
    usage: "기술 스택 태그"
  card:
    base: "Card"
    surface: "bg-card, border, --sys-radius-surface"
    usage: "공통 정보 구획; 프로젝트/인물 갤러리는 전용 구성 허용"
  status:
    base: "StatusBadge"
    usage: "neutral / information / positive / warning / danger + 텍스트"
  empty-state:
    base: "Empty; 필요에 따라 EmptyHeader / EmptyTitle / EmptyDescription / EmptyContent 조합"
    usage: "빈 이유와 다음 행동. 기존 편집형 레이아웃 유지 가능."
  search:
    base: "SearchField"
    usage: "label, value, onValueChange, 설명/오류/결과 상태, 지우기 후 포커스 복귀"
  nav-top:
    base: "Navbar + 모바일 Sheet"
    height: "var(--sys-navigation-height)"
  footer:
    base: "Footer"
    surface: "어두운 페이지는 --sys-workbench, 밝은 페이지는 --sys-sheet-bright"
---
## Overview

현재 시스템은 **Stage·Workbench·Sheet 세 표면 모드**를 사용한다. 홈의 어두운 브랜드 장면, 문서의 밀도 높은 작업면, 위키·아카이브의 밝은 기록 화면이 한 사이트 안에서 공존한다. 팔레트는 `Stage → Workbench → Workbench Strong`과 `Sheet Muted → Sheet → Sheet Bright`의 여섯 단계로 관리한다.

- **기준 값**: `frontend/tokens.css`의 `--sys-*` 토큰.
- **컴포넌트 연결**: `frontend/src/app/globals.css`의 Tailwind 매핑과 `components/ui`.
- **표면 지정**: `data-surface="stage|workbench|sheet"`. 전역 dark 클래스와 별개로 해당 구역의 색상과 color-scheme을 결정한다.
- **동작 기반**: shadcn 형태의 로컬 UI와 Base UI. 기존 컴포넌트를 먼저 재사용한다.
- **현행 사용 문서**: `/design-system`. 실제 컴포넌트 예제와 규격표를 함께 유지한다.
- **규모 원칙**: 단일 앱 내부에서 관리한다. 여러 화면의 공통 동작을 묶되 모든 페이지 구성을 범용 컴포넌트로 만들지 않는다.

## Colors

### Brand Accent

- **Bold**: `--sys-brand-bold`는 밝은 Sheet에서 대표 행동을 나타낸다.
- **Accent**: `--sys-brand-accent`는 어두운 표면의 대표 행동과 밝은 보조 강조에 사용한다.
- 각 전경은 `--sys-brand-on-bold` / `--sys-brand-on-accent`와 짝지어 사용한다.
- 컴포넌트에서는 `bg-primary`, `text-primary-foreground` 등 표면에 매핑된 역할을 우선한다. 오렌지와 파랑의 듀얼 액센트는 현재 기본 규칙이 아니다.

### Surface

| Surface | 기본 토큰 | 역할 |
| --- | --- | --- |
| Stage | `--sys-stage` | 홈·쇼케이스의 어두운 브랜드 장면 |
| Workbench | `--sys-workbench`, `--sys-workbench-strong` | 문서·도구의 밀도 높은 어두운 작업면 |
| Sheet | `--sys-sheet-muted`, `--sys-sheet`, `--sys-sheet-bright` | 밝은 목록 배경·읽기 표면·가장 밝은 푸터 |

밝은 화면 안에서도 포털은 DOM 부모의 변수를 자동 상속하지 않는다. `DialogContent`, `SelectContent`, `PopoverContent`, `AlertDialogContent`, `SheetContent`에는 필요한 `data-surface`를 명시한다. 새로운 context나 테마 엔진을 추가하기 전에 이 규칙으로 해결한다.

밝은 표면의 명도 순서는 `Sheet Muted < Sheet < Sheet Bright`다. `Sheet Muted`는 위키 갤러리와 홈 패널처럼 넓은 보조 배경, `Sheet`는 읽기·사이드바·카드의 기본 표면, `Sheet Bright`는 밝은 페이지의 공통 Footer에 사용한다. 페이지별 색상값을 따로 복제하지 않고 이 토큰을 수정해 모든 사용처에 반영한다.

### Text

- `--foreground` / `--muted-foreground`: 현재 표면의 기본·보조 텍스트.
- `--sys-ink` / `--sys-ink-muted`: 밝은 표면용 명시 값.
- `--sys-ink-inverse` / `--sys-ink-inverse-muted`: 어두운 표면용 명시 값.

### Border & Input

- `--border` / `--input`: 현재 표면의 경계.
- `--ring`: 키보드 포커스. 일반 hover나 selected와 구분한다.
- 입력은 오류를 색상만으로 전달하지 않고 라벨과 오류 문구를 연결한다.

### Track Accent

기존 `--track-*`와 `--chart-*`는 호환용 값이다. 모든 트랙에 고유 그라데이션을 의무화하지 않는다. 새 상태 색이나 트랙 색이 필요하면 먼저 기존 의미 토큰으로 표현할 수 있는지 확인한다. 현재 홈과 인물 카드의 장식은 페이지별 구성으로 유지한다.

### Semantic

정보·성공·주의·위험은 `--status-information`, `--status-positive`, `--status-warning`, `--status-danger`와 `StatusBadge`로 구분한다. 역할과 읽을 수 있는 텍스트를 함께 사용한다. 대표 행동의 hover는 `--sys-action-hover`가 담당하며, 표면별 기존 color-mix를 유지한다.

## Typography

### Font Stack

- **Body/UI**: Pretendard 우선. Pretendard가 지원하는 라틴 문자는 Geist로 자동 분리되지 않는다.
- **Display**: Geist → Pretendard. 브랜드 워드마크는 별도의 `--font-wordmark`를 사용할 수 있다.
- **Mono**: Geist Mono.

### Hierarchy

| Role | 기준 | 기본 굵기 | 용도 |
| --- | --- | --- | --- |
| Display | `--sys-type-display-*` | 700 | 브랜드 장면 |
| Section | `--sys-type-section-*` | 700 | 큰 콘텐츠 구획 |
| Title | `--sys-type-title-*` | 700 | 페이지·큰 패널 제목 |
| Heading | `--sys-type-heading-*` | 600 | 일반 구획·다이얼로그 제목 |
| Body L | `--sys-type-body-lg-*` | 400 | 긴 본문 |
| Body M | `--sys-type-body-*` | 400 | 설명과 목록 |
| UI | `--sys-type-ui-*` | 500 | 기본 컨트롤 |
| Meta | `--sys-type-meta-*` | 600 | 짧은 분류·보조 정보 |
| Code | `--sys-type-code-*` | 400 | 코드·경로 |

### Principles

기본 UI는 size/weight/leading/tracking의 복합 역할을 따른다. Button의 XS/SM/Touch는 600, MD/LG는 500이며 현재 외형을 유지한다. 홈·프로젝트·인물 소개의 기존 display 크기와 굵기 변형은 로컬 예외로 허용한다. 예외를 새 전역 타입 역할로 자동 승격하지 않는다.

## Layout

### Spacing System

- `--sys-space-*`: 공통 간격. 같은 값의 Tailwind `gap-2`, `p-6` 등은 고정 척도로 사용할 수 있다.
- `--sys-container-max` / `--sys-gutter`: 외곽 폭과 가변 여백.
- `--sys-reading-max`: 긴 본문 폭.
- `--sys-section-space`: 일반 섹션 리듬. 기존 홈 배치는 일괄 교체하지 않는다.
- `--space-*` / `--text-*`: 기존 화면의 호환 값. 주변 화면을 검증하며 점진적으로 이전한다.

### Grid

프로젝트 갤러리, 인물 목록, 문서 본문은 콘텐츠에 맞는 별도 그리드를 유지한다. 모든 화면을 같은 카드 그리드로 바꾸지 않는다. `SiteFrame`이 문서의 단일 `main`을 소유하고 페이지 내부는 `div`, `section`, `aside`로 구성한다.

## Elevation & Depth

| Level | 기준 | 사용 |
| --- | --- | --- |
| Flat | surface + border | 일반 Card·목록·구획 |
| Raised | `--sys-shadow-raised` | 떠 있는 도구·Popover |
| Overlay | `--sys-shadow-overlay` | Dialog·modal |
| Brand scene | 페이지 로컬 광원·그라데이션 | 홈·프로젝트 쇼케이스 |

기본 Card에는 임의 그림자나 glow를 추가하지 않는다. z-index는 `--sys-z-raised`, `--sys-z-sticky`, `--sys-z-overlay` 역할을 따른다.

## Shapes

### Border Radius

| Token | 값 | 용도 |
| --- | --- | --- |
| `--sys-radius-control` | 0 | Button·Input·Badge |
| `--sys-radius-surface` | 0 | Card·Alert·Dialog·Empty |
| `--sys-radius-workbench` | 6px | 고밀도 작업면의 제한적 내부 요소 |
| `--sys-radius-round` | 999rem | 점·원형 이미지 등 |

일반 `rounded-*` ladder는 호환용이다. 새 기본 컴포넌트는 위 의미 토큰을 사용한다.

## Components

`components/ui`의 기존 컴포넌트를 먼저 사용한다. 행동·입력·상태를 재구현하지 않되, 콘텐츠 카드와 브랜드 장면은 로컬 구성을 허용한다.

### Buttons

- `default`: 대표 행동. `secondary` / `outline`: 보조 행동. `ghost`: 낮은 위계. `destructive`: 위험 행동. `link`: 문장 속 행동.
- 크기는 XS=24, SM=32, MD=36, LG=40, Touch=44px이며 `--sys-control-*`에 연결된다. 아이콘 전용은 접근 가능한 이름을 필수로 제공한다.
- 실제 동작은 Button, URL 이동은 Next Link/TextLink를 사용한다. 이동을 버튼처럼 표시할 때 `buttonVariants`를 Link에 적용할 수 있다.
- `loading`은 busy 상태와 실행 차단을 묶는다. `loadingLabel`은 정상/진행 문구 중 큰 폭을 미리 확보해 전환 시 폭을 유지한다. 진행 중 포커스를 유지하고, 결과는 가까운 `role="status"` 또는 오류 문구로 전달한다.
- `disabled`는 현재 실행 불가, `loading`은 실행 중이라는 구분을 유지한다.
- 결과 조건은 ToggleGroup/pressed 상태로, 관련 패널 탐색은 Tabs로 표현한다. 프로젝트 연도 필터는 ToggleGroup을 사용한다.

### Badges

분류는 Badge, 상태는 StatusBadge를 우선한다. 상태에 의미가 있는 문구를 함께 둔다. 기술 태그의 pill 형태나 그라데이션을 전역 규칙으로 강제하지 않는다.

### Cards

Card는 각진 경계와 표면색을 제공한다. 화면별 padding과 배치는 허용하되 기본 radius/shadow를 매번 되돌리는 CSS는 피한다. 프로젝트와 인물 카드의 기존 이미지·편집 구성을 유지한다.

### Navigation

Navbar는 현재 경로에 따른 표면과 활성 링크를 표현하고, 모바일 메뉴는 Sheet를 사용한다. 포커스·Escape·닫은 뒤 트리거 복귀를 확인한다. Breadcrumb, OnThisPage와 문서 탐색은 각 기능에 맞게 재사용한다.

### Footer

어두운 페이지의 Footer는 `--sys-workbench`, 밝은 페이지의 Footer는 `--sys-sheet-bright`를 사용한다. 밝은 매핑은 `data-footer-tone="light"`가 있는 홈·아카이브·위키에 공통 적용한다. 홈 CTA의 정적 그라데이션은 Footer 색이 아니라 `--sys-sheet`와 `--sys-brand-accent`의 혼합으로 유지한다. 공통 컴포넌트 정리 때문에 새로운 스크롤 전환 효과를 추가하지 않는다.

### Empty State

Empty를 기본으로 빈 이유와 다음 행동을 함께 제시한다. 위키의 기존 편집형 배치는 유지할 수 있다. 검색은 SearchField의 라벨·지우기·상태 연결을 재사용한다. 폼 오류는 FieldError와 `aria-describedby`/`aria-invalid`, 구획 오류는 Alert와 재시도 동선을 사용한다.

## Hero Section

현재 HeroEffect와 HeroTitle의 그래픽·타입·위상 이동을 유지한다. 히어로 효과는 공통 컨트롤에 적용하지 않는다. 모션 변경 시 정지 화면만으로 판단하지 않고 시간 경과와 reduced motion을 확인한다. 밝기·속도·배치는 별도 요청 없이 일괄 변경하지 않는다.

## Gradient System

브랜드 구간의 기존 로컬 그라데이션을 유지한다. 홈 CTA는 `--sys-sheet`를 시작색으로 두고 아래쪽에서 `--sys-brand-accent`를 혼합하며, `--sys-sheet-muted` 또는 `--sys-sheet-bright` 변경에 연동하지 않는다. 색 보간 방식은 표현 목적에 맞게 명시하고, 기본 Button·Badge·Card에 그라데이션을 의무화하지 않는다. `gradient-text`, `glow-orange` 등 옛 이름은 새 브랜드 규정이 아니다.

## Do's and Don'ts

### Do

- 공통 컨트롤은 variant/size와 표면 토큰을 먼저 사용한다.
- 포털 콘텐츠에 의도한 표면을 명시한다.
- 필터·탭·링크의 의미에 맞는 컴포넌트와 키보드 동작을 사용한다.
- 검색 라벨, 오류 연결, busy 상태와 결과 문구를 제공한다.
- CSS와 문서의 규격을 함께 갱신하고 실제 사용처를 확인한다.
- 기본 모션은 `--sys-motion-*` / `--sys-ease-*`를 사용하고 reduced motion에 대응한다.

### Don't

- 옛 오렌지·다크 전용 규정으로 현재 화면을 되돌리지 않는다.
- 기본 컨트롤을 만들면서 hover 색·높이를 토큰과 별개로 중복 정의하지 않는다.
- 기존 페이지의 모든 native 요소·CSS Module·콘텐츠 카드를 일괄 교체하지 않는다.
- 단순 필터에 불완전한 tab 역할을 붙이거나 페이지에 main을 중첩하지 않는다.
- 실수요 없이 Toast·DatePicker·DataTable 등 전체 라이브러리를 늘리지 않는다.
- 인증·저장 API를 디자인 시스템 정리 범위에서 임의로 변경하지 않는다.

## Responsive Behavior

### Breakpoints

| Name | Width | 기준 |
| --- | --- | --- |
| Compact | <640px | 1열 중심, 작은 화면의 터치·텍스트 가독성 |
| Small | 640–767px | 콘텐츠에 따라 2열 허용 |
| Medium | 768–1023px | 탐색/그리드 점진 확장 |
| Large | 1024–1279px | 넓은 프로젝트 배치와 사이드 탐색 |
| Wide | 1280px+ | 최대 폭과 읽기 폭 유지 |

### Collapsing

각 화면의 기존 breakpoint를 유지한다. 프로젝트는 작은 화면의 필터 스크롤과 큰 화면의 rail 배치를 보존한다. 문서·위키는 본문 가독성과 탐색 접근성을 우선한다. 공통 UI 변경 시 모바일 390px와 데스크톱 1280px 이상에서 넘침·포커스·overlay를 확인한다.

## Iteration Guide

1. `tokens.css` → `globals.css` 매핑 → `components/ui` → 실제 소비 화면 순서로 영향 범위를 확인한다.
2. 현재 화면의 크기·색·배치를 기록하고, 의도하지 않은 변화가 없는지 브라우저로 비교한다.
3. 새 UI가 필요하면 기존 로컬 컴포넌트와 Base UI를 먼저 확인한다. 독립 패키지나 새 테마 엔진은 선행 조건이 아니다.
4. `/design-system`의 규격표와 실제 예제를 함께 갱신한다. 값만 나열하고 동작이 다른 문서를 남기지 않는다.
5. 타입 검사와 변경 파일 lint, 키보드·검색·포털·진행 상태 검증을 수행한다. 실제 외부 데이터를 바꾸는 검증은 별도 범위를 정한다.

## Known Gaps

- 기존 Home/Docs/Wiki의 `--space-*`, `--text-*`와 일부 장식 유틸리티는 점진적 이전 대상으로 남아 있다. 이번 정리에서는 외형 보존을 우선한다.
- Select·일반 Dialog·Popover·Card·Alert 등의 상세 문서 예제는 순차적으로 보완한다.
- Checkbox·Radio·Switch·Tooltip·Toast·Skeleton은 실제 요구가 생길 때 추가한다.
- 모든 표면/상태의 색 대비와 전체 인증 후 흐름의 접근성 전수 검증은 별도 작업이다.
- 글로벌 테마 토글, 차트 시스템, 별도 디자인 시스템 패키지는 현재 제공 범위가 아니다.
