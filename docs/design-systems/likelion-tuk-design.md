# LIKELION TUK Design System v2.4

- 상태: `CORE BASELINE`
- 갱신: `2026-07-27`
- 토큰 권위: [`frontend/tokens.css`](../../frontend/tokens.css)
- UI 권위: `frontend/src/components/ui`
- 시각 명세: `/design-system` · `CORE 05`
- 실험: `/design-system/lab`
- 판단 근거와 변경 기록: [`design-system-audit-2026-07.md`](./design-system-audit-2026-07.md)

이 문서는 운영 원칙이나 페이지 평가를 나열하는 문서가 아니다. 새 UI가 직접 참조할 Foundation 값, 공용 컴포넌트 API와 필수 상태를 정의한다. Home·Docs·Wiki의 평가, Core 승격 근거와 `main` 비교는 감사 문서에서 관리한다.

## 1. 표면과 색

### 1.1 Surface

Surface는 전역 light/dark theme가 아니라 콘텐츠 재질이다.

| Token | Value | Use |
| --- | --- | --- |
| `--sys-stage` | `oklch(0.135 0.023 236)` | 브랜드 장면과 몰입형 배경 |
| `--sys-workbench` | `oklch(0.17 0.028 236)` | 문서·콘솔·운영 작업면 |
| `--sys-workbench-strong` | `oklch(0.205 0.032 236)` | Workbench의 한 단계 높은 표면 |
| `--sys-sheet` | `oklch(0.965 0.014 218)` | 기록·목록·비교 화면 |
| `--sys-sheet-muted` | `oklch(0.925 0.022 218)` | Sheet 내부의 보조 구획 |

`--sys-canvas`, `--sys-canvas-raised`, `--sys-canvas-strong`은 기존 route를 위한 호환 alias다. 신규 UI는 Surface 역할 이름을 사용한다.

### 1.2 Semantic colors

| Group | Token | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| Text | `--sys-ink` | `oklch(0.17 0.025 236)` | 같음 | 밝은 표면의 기본 전경 |
| Text | `--sys-ink-muted` | `oklch(0.35 0.032 232)` | 같음 | 밝은 표면의 보조 전경 |
| Text | `--sys-ink-inverse` | `oklch(0.955 0.012 218)` | 같음 | 어두운 표면의 기본 전경 |
| Text | `--sys-ink-inverse-muted` | `oklch(0.72 0.026 220)` | 같음 | 어두운 표면의 보조 전경 |
| Boundary | `--sys-rule` | `oklch(0.79 0.025 220)` | 같음 | 밝은 표면의 구조선 |
| Boundary | `--sys-rule-inverse` | `oklch(0.31 0.035 234)` | 같음 | 어두운 표면의 구조선 |
| Action | `--sys-action` | `oklch(0.63 0.18 235)` | `oklch(0.72 0.16 232)` | 대표 행동·선택·focus |
| Action | `--sys-action-soft` | `oklch(0.94 0.045 205)` | `oklch(0.82 0.08 205)` | 보조 행동·선택 배경·정보 |
| Action | `--sys-action-ink` | `oklch(0.20 0.035 232)` | `oklch(0.08 0.02 232)` | Action 배경 위 전경 |
| Status | `--sys-positive` | `oklch(0.48 0.14 155)` | `oklch(0.76 0.14 155)` | 완료·공개·정상 |
| Status | `--sys-warning` | `oklch(0.63 0.15 75)` | `oklch(0.80 0.15 80)` | 주의·보완·지연 |
| Status | `--sys-danger` | `oklch(0.577 0.245 27.325)` | `oklch(0.68 0.20 25)` | 오류·삭제·위험 |
| Focus | `--sys-focus` | `oklch(0.63 0.18 235)` | `oklch(0.72 0.16 232)` | 2px focus-visible outline |

색은 보이는 이름이 아니라 역할로 선택한다. 모집용 Signal Yellow는 캠페인 Local 색이며 `warning`을 대신하지 않는다.

## 2. Typography

한 역할의 size·weight·leading·tracking은 하나의 composite token으로 사용한다. 일부 값만 섞어 새 조합을 만들지 않는다. 실제 로드 weight인 `400 / 600 / 700`만 사용한다.

| Role | Size | Weight | Leading | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| Display | `clamp(4rem, 10vw, 10rem)` | `700` | `0.82` | `-0.08em` | Home hero와 signature scene |
| Section | `clamp(2.7rem, 5.8vw, 5.6rem)` | `700` | `1.03` | `-0.06em` | 에디토리얼 route의 주요 section |
| Title | `clamp(1.75rem, 3vw, 3rem)` | `700` | `1.10` | `-0.04em` | feature·route·large panel 제목 |
| Heading | `20px` | `600` | `28px` | `-0.025em` | component·dialog·panel 제목 |
| Body L | `16px` | `400` | `28px` | `0` | 긴 본문과 읽기 중심 화면 |
| Body M | `14px` | `400` | `24px` | `0` | 짧은 설명·목록·component body |
| UI | `14px` | `600` | `20px` | `0` | button·tab·field label |
| Meta | `12px` | `600` | `16px` | `0.06em` | 짧은 분류·상태·기술 label |
| Code | `12px` | `400` | `20px` | `0` | token·경로·코드·식별자 |

- 한국어 본문: Pretendard
- Display와 영문: Geist, 한국어 fallback은 Pretendard
- 코드·토큰·경로·날짜: Geist Mono
- 긴 본문 최대 폭: `--sys-reading-max / 46rem / 736px`
- 한국어 큰 제목은 `word-break: keep-all`과 의도된 줄바꿈을 사용해 한두 글자 고아 줄을 만들지 않는다.

## 3. Spacing과 layout

### 3.1 Spacing scale

2px는 optical correction, 6px는 compact control 내부 anatomy에만 허용한다. 일반 layout은 아래 제한된 4px 기반 scale을 사용한다.

| Token | Value | Use |
| --- | --- | --- |
| `--sys-space-0-5` | `2px` | optical correction only |
| `--sys-space-1` | `4px` | micro inset·icon correction |
| `--sys-space-1-5` | `6px` | compact control anatomy only |
| `--sys-space-2` | `8px` | icon–label·dense inline gap |
| `--sys-space-3` | `12px` | field stack·compact cell padding |
| `--sys-space-4` | `16px` | default control group·row padding |
| `--sys-space-5` | `20px` | large control padding·small gutter |
| `--sys-space-6` | `24px` | panel padding·default grid gap |
| `--sys-space-8` | `32px` | compact content block |
| `--sys-space-10` | `40px` | subsection separation |
| `--sys-space-12` | `48px` | large content group |
| `--sys-space-16` | `64px` | major content break |
| `--sys-space-20` | `80px` | large layout break |
| `--sys-space-24` | `96px` | page section minimum |
| `--sys-space-36` | `144px` | editorial section maximum |

### 3.2 Shared frame

| Token | Value | Use |
| --- | --- | --- |
| `--sys-container-max` | `100rem / 1600px` | wide 화면 외곽선 |
| `--sys-gutter` | `clamp(1.25rem, 4vw, 4.5rem)` | `20–72px` responsive inset |
| `--sys-reading-max` | `46rem / 736px` | 긴 본문 최대 폭 |
| `--sys-grid-columns` | `12` | desktop composition |
| `--sys-section-space` | `clamp(6rem, 11vw, 10rem)` | `96–160px` section rhythm |
| `--sys-navigation-height` | `4rem / 64px` | global navigation |

### 3.3 Shape, depth, icon

| Type | Token | Value | Use |
| --- | --- | --- | --- |
| Radius | `--sys-radius-control` | `0px` | button·input·badge의 Core 기본값 |
| Radius | `--sys-radius-surface` | `0px` | panel·dialog·empty의 구조 경계 |
| Radius | `--sys-radius-workbench` | `6px` | Docs 같은 고밀도 작업면 내부에만 허용 |
| Radius | `--sys-radius-round` | `999rem` | avatar·progress dot only |
| Rule | `--sys-rule-hair` | `1px` | section·row·panel boundary |
| Rule | `--sys-rule-strong` | `2px` | selected·focus·active indicator |
| Shadow | `--sys-shadow-raised` | 2 layers | popover·floating toolbar |
| Shadow | `--sys-shadow-overlay` | 2 layers | dialog·modal only |
| Icon | `--sys-icon-sm` | `16px` | button·metadata |
| Icon | `--sys-icon-md` | `20px` | navigation·field affordance |
| Icon | `--sys-icon-lg` | `24px` | empty state·feature marker |

반복 콘텐츠는 shadow보다 rule과 spacing으로 구분한다. Home CTA와 Wiki control에서 반복되는 직선형 geometry를 Core로 삼고, Docs의 작은 곡률은 Workbench 내부의 compact affordance로만 사용한다. route가 다르다는 이유로 구조물의 radius를 임의로 늘리지 않는다.

## 4. Components

`/design-system`의 시편은 별도 모형이 아니라 아래 공용 source를 직접 렌더링한다.

### 4.1 Button

#### Variants

| Variant | API | Background | Foreground | Border | Use |
| --- | --- | --- | --- | --- | --- |
| Primary | `default` | `--sys-action` | `--sys-action-ink` | `--sys-action` | action group의 대표 행동 1개 |
| Secondary | `secondary` | secondary 16% | foreground | secondary 42% + border | 대표 행동을 보조하는 안전한 행동 |
| Outline | `outline` | transparent | foreground | border | 동일 위계의 보조 행동 |
| Ghost | `ghost` | transparent | muted foreground | transparent | toolbar와 낮은 위계 행동 |
| Destructive | `destructive` | danger 14% | `--sys-danger` | danger 36% | 되돌리기 어려운 행동 |
| Link | `link` | transparent | `--sys-action` | none | 문장 안의 action. 이동은 Link 사용 |

#### Sizes

| Size | API | Height | Type | Padding / icon edge | Gap | Icon | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| XS | `xs` | `24px` | `12 / 16px · 600` | `8 / 6px` | `4px` | `12px` | 비터치 dense utility |
| SM | `sm` | `32px` | `13 / 16px · 600` | `12 / 10px` | `6px` | `14px` | table·toolbar |
| MD | `default` | `36px` | `14 / 20px · 600` | `16 / 12px` | `8px` | `16px` | 기본 Button |
| LG | `lg` | `40px` | `14 / 20px · 600` | `24 / 16px` | `8px` | `16px` | 강조 action |
| Touch | `touch` | `44px` | `15 / 20px · 600` | `20 / 16px` | `8px` | `16px` | route CTA·mobile hit area |

- 아이콘 단독 크기는 같은 높이의 정사각형이며 접근 가능한 이름이 필요하다.
- padding의 두 번째 값은 inline start/end 아이콘이 닿는 쪽의 optical edge padding이다.
- `disabled`는 조작과 focus가 모두 불가능한 경우에 사용한다. 이유를 설명하면서 focus 순서를 유지해야 하면 Base Button의 `disabled + focusableWhenDisabled`를 사용하고 `aria-disabled`만 수동으로 붙이지 않는다.
- busy 상태는 label 폭과 control 위치를 유지하고 `aria-busy`와 구체적인 진행 문구를 제공한다.
- press는 geometry를 흐리는 scale 대신 `translateY(1px)`를 사용하고, hover에는 shadow를 추가하지 않는다.
- `path`, `path-secondary`, `path-sm`은 기존 route용 호환 API이며 Core 목록에 새 variant로 추가하지 않는다.

### 4.2 Input

| Property | Value |
| --- | --- |
| Height | `36px` |
| Padding X | `12px` |
| Desktop type | `14 / 20px · 400` |
| Compact type | `16 / 24px · 400` — mobile zoom 방지 |
| Border / radius | `1px / 0px` |
| Focus | `2px outline + 2px offset` |
| Hover | action 34% + border |
| Invalid | danger border + danger 8% fill, focus일 때 danger outline |
| Disabled | input 54% fill + `opacity: .7` |
| Read only | input 36% fill + muted foreground |

Field는 label, control, description 또는 error를 하나의 계약으로 본다. label은 `14 / 20px · 600`, description과 error는 `12 / 16px · 400`이다. `name`과 상황에 맞는 `autocomplete`를 제공하며 오류는 해당 field 바로 뒤에 둔다.

### 4.3 Tabs

| Property | Value |
| --- | --- |
| Trigger height / padding X | `36px / 12px` |
| Type | `14 / 20px · 600` |
| List gap / icon gap | `4px / 6px` |
| Active indicator | `2px` bottom rule |
| Radius | `0` |
| Focus | `2px outline + 2px offset` |

같은 화면의 관련 보기를 바꿀 때 사용한다. Compact에서 trigger를 줄이거나 숨기지 않고 TabsList 내부에서만 가로 스크롤한다. URL query와 결합되는 검색 조건은 별도 filter control을 사용한다.

### 4.4 Badge

| Property | Value |
| --- | --- |
| Height / padding X | `24px / 8px` |
| Type | `12 / 16px · 600` |
| Gap / icon | `4px / 12px` |
| Border / radius | `1px / 0px` |
| Motion | 정적 `0ms`, 링크 Badge의 hover만 `160ms` |

공개 variant는 `neutral / information / positive / warning / danger`다. 색만으로 상태를 전달하지 않고 label을 함께 쓴다.

### 4.5 Empty

| Property | Value |
| --- | --- |
| Outer gap | `24px` |
| Padding | `24px`, medium 이상 `48px` |
| Radius | `0px` |
| Media / icon | `40px / 24px` |
| Media fill / border | action `8%` / action `30% + border` |
| Title | `20 / 28px · 600` |
| Body / max copy | `14 / 24px · 384px` |

빈 이유, 현재 범위와 다음 행동을 포함한다. Loading과 Error도 같은 결과 영역을 유지해 layout shift를 줄인다.

### 4.6 Link

- URL이 바뀌는 이동은 Link, 현재 화면의 상태를 바꾸는 동작은 Button을 사용한다.
- text link의 최소 hit area는 `44px`, type은 `14 / 20px · 600`, gap은 `8px`, icon은 `16px`, underline offset은 `4px`이다.
- text link의 실제 source는 `@/components/ui/text-link.tsx`이며 내부 이동은 `TextLink`, 외부 이동은 `ExternalTextLink`를 사용한다.
- 버튼 형태의 링크는 `buttonVariants`를 사용해 Button과 같은 값을 공유한다.
- 외부 새 창은 아이콘과 접근 가능한 문구를 함께 제공한다.

### 4.7 Table

| Property | Value |
| --- | --- |
| Header height | `40px` |
| Header type | `14 / 20px · 600` |
| Body row / logical block inset | `48px / 12px` |
| Cell padding X | `12px` |
| Body type | `14 / 24px · 400` |
| Row motion | 정적 `0ms`, `interactive`만 `160ms` |
| Compact overflow | horizontal scroll |

caption과 열 제목을 제공하고 비교 순서를 유지한다. 정적 행에는 hover를 주지 않으며 실제 링크나 행 동작이 있을 때만 `interactive`를 지정한다. 작은 화면에서 의미 있는 열을 임의로 숨기지 않는다.

### 4.8 AlertDialog

| Property | Value |
| --- | --- |
| Max width | `512px` |
| Padding / gap | `24px / 16px` |
| Radius / shadow | `0px / --sys-shadow-overlay` |
| Title | `20 / 28px · 600` |
| Body | `14 / 24px · 400` |
| Enter / exit | `260ms / 210ms` |
| Action height | Compact `44px`, Small 이상 `36px` |
| Max height / overflow | `100dvh - 32px` / content scroll |

대상과 결과를 다시 말하고, “확인” 대신 실행될 행동을 버튼 label로 쓴다. 안전한 취소가 초기 focus를 받고, focus trap, Escape, 취소와 trigger로의 focus return이 필수다.

## 5. Interaction과 motion

| State | Visual | Timing | Accessibility |
| --- | --- | --- | --- |
| Hover | fill 또는 rule 대비를 한 단계 높임 | `160ms` | 필수 정보는 hover에만 두지 않음 |
| Focus | `2px --sys-focus` outline + `2px` offset | 즉시 | `:focus-visible` |
| Disabled | 크기는 유지하고 대비를 낮춤 | 없음 | `disabled` 또는 이유가 있는 `aria-disabled` |
| Loading | label 폭과 control 위치 유지 | 작업 중 | `aria-busy`와 구체적인 진행 문구 |
| Empty | 기존 결과 영역 유지 | 없음 | 빈 이유와 다음 행동 |
| Error | 원인 가까이에 Danger 역할 사용 | 없음 | 수정 또는 재시도 방법 |

| Token | Duration | Use |
| --- | --- | --- |
| `--sys-motion-instant` | `100ms` | focus ring·immediate acknowledgement |
| `--sys-motion-fast` | `160ms` | hover·press·compact feedback |
| `--sys-motion-state` | `260ms` | selection·filter·result change |
| `--sys-motion-layout` | `420ms` | panel·nearby layout transition |
| `--sys-motion-enter` | `520ms` | 안정적인 entrance |
| `--sys-motion-exit` | `210ms` | entrance보다 짧은 exit |
| `--sys-motion-scene` | `760ms` | Home의 한 번뿐인 signature scene |

`transition: all`과 기본 bounce/overshoot를 사용하지 않는다. `prefers-reduced-motion`에서는 이동과 zoom을 제거하고 같은 정보 구조를 유지한다.

## 6. Responsive contract

| Range | Width | Required behavior |
| --- | --- | --- |
| Compact | `320–639px` | 1열, rail→horizontal index, table horizontal scroll |
| Small | `640–767px` | 2열 허용, primary action full-width 해제 |
| Medium | `768–1023px` | navigation 확장, secondary rail 조건부 표시 |
| Large | `1024–1279px` | 12열 grid, 2–3열 composition |
| Wide | `1280px+` | 100rem container, reading width 유지, 외곽 여백만 확장 |

Compact에서도 정보·다음 행동·focus 순서를 잃지 않는다. 긴 한국어 제목은 `word-break: keep-all`과 의도된 줄바꿈을 사용하고, 표는 page 전체가 아니라 자체 container 안에서만 스크롤한다.

## 7. Core 경계

- Core 페이지에는 `Foundation / Components / Behavior`의 실제 기준만 둔다.
- Home·Docs·Wiki 평가는 감사 문서에 둔다.
- Candidate와 고변동성 실험은 `/design-system/lab`에 둔다.
- Local signature와 캠페인 색은 품질이 높아도 공용 token으로 승격하지 않는다.
- 호환 alias와 Legacy component는 기존 화면을 보호하되 신규 표준 목록에는 노출하지 않는다.

값 변경은 `frontend/tokens.css`에서 시작하고 공용 UI와 `/design-system` 시편을 함께 검증한다.
