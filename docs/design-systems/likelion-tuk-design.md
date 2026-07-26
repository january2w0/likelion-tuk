# LIKELION TUK Design System v2

- 상태: `CORE BASELINE`
- 갱신: `2026-07-25`
- 코드 권위: [`frontend/tokens.css`](../../frontend/tokens.css)
- 시각 명세: `/design-system`
- 실험: `/design-system/lab`

## 1. 이 시스템이 해결하는 문제

메인, 문서, 위키를 똑같은 화면으로 만들지 않는다. 세 화면에서 반복되는 좋은 선택만 공통 기반으로 삼고, 각 페이지의 목적에 필요한 밀도와 읽기 순서는 별도의 페이지 문법으로 둔다.

현재 구현은 최종 디자인이 아니라 근거다. 어떤 패턴이 두 개 이상의 실제 화면에서 반복되고 접근성·반응형·상태 기준을 갖췄을 때만 Core로 승격한다.

## 2. 근거와 방향

| 근거 | 채택하는 기준 | 그대로 복제하지 않는 것 |
| --- | --- | --- |
| Home | 강한 첫 문장, 실제 프로젝트와 활동을 증거로 연결 | 모든 섹션의 과도한 연출 |
| Docs | 탐색–읽기–실행의 명확한 흐름, 제한된 본문 폭 | 제품 화면과 무관한 문서 도구 장식 |
| Wiki | 필터와 메타데이터 중심의 고밀도 탐색 | 카드마다 다른 장식 규칙 |
| References | Geist·Atlassian의 토큰 체계, Vercel·Resend·Linear의 절제 | 레퍼런스의 브랜드 색과 레이아웃 복제 |
| Expressive references | Antigravity·Studio Dumbar의 목적 있는 한 장면 | 전 구간 WebGL, 스크롤 잠금, 상시 자동 모션 |

핵심 시각 언어는 **Technical editorial**이다. 큰 한국어 문장으로 방향을 말하고, 그리드와 얇은 규칙선으로 구조를 드러내며, 실제 사람·프로젝트·문서를 시각적 증거로 둔다.

## 3. 네 가지 원칙

1. **Structure** — 그림자나 장식보다 그리드, 읽기 폭, 간격, 규칙선으로 위계를 만든다.
2. **Evidence** — 실제 프로젝트 이미지, 구성원, 문서, 상태를 화면의 주인공으로 둔다.
3. **Signal** — 한 viewport에서 강한 색과 핵심 행동은 하나만 둔다.
4. **Motion** — 움직임은 진입, 선택, 진행, 공간 전환을 설명해야 한다.

항상 지킬 것:

- 의미에 맞는 HTML과 보이는 `:focus-visible`
- 실제 콘텐츠 기준의 loading, empty, error 상태
- 320px부터 wide 화면까지 보존되는 읽기·조작 순서
- 모션 없이도 전달되는 정보 구조

피할 것:

- gradient headline, glass card, pill badge의 반복
- 근거 없는 3D 오브젝트, 가짜 dashboard 숫자, 채움용 문구
- hover 시 레이아웃 이동, 기본 bounce/overshoot
- 같은 viewport에서 경쟁하는 다중 autoplay 장면

## 4. Foundations

### 4.1 Surface

다크와 라이트는 테마 토글이 아니라 콘텐츠 모드다.

- `Canvas / --sys-canvas`: 브랜드 장면, 프로젝트, 미디어 아카이브
- `Sheet / --sys-sheet`: 문서, 위키, 일정, 운영 도구
- 한 섹션 안에서 표면을 임의로 섞지 않는다. 다른 표면으로 전환할 때는 섹션 경계와 읽기 목적이 분명해야 한다.

### 4.2 Semantic color roles

| Token | 역할 |
| --- | --- |
| `--sys-canvas` | 어두운 기본 바닥 |
| `--sys-canvas-raised` | 어두운 보조 표면 |
| `--sys-sheet` | 밝은 작업면 |
| `--sys-sheet-muted` | 밝은 보조 표면 |
| `--sys-ink` / `--sys-ink-muted` | 밝은 표면의 전경 |
| `--sys-ink-inverse` / `--sys-ink-inverse-muted` | 어두운 표면의 전경 |
| `--sys-rule` / `--sys-rule-inverse` | 구조 구분선 |
| `--sys-action` | CTA, active, focus |
| `--sys-action-soft` | 진행, 보조 정보, 부분 강조 |
| `--sys-attention` | 모집처럼 가장 긴급한 단일 행동 |
| `--sys-focus` | 키보드 focus 외곽선 |

색은 이름이 아니라 역할로 호출한다. 새로운 색 계열은 성공·경고·오류처럼 새로운 의미가 있을 때만 추가한다.

### 4.3 Typography

- 기본: Pretendard / system sans
- 코드·경로·토큰·날짜: Geist Mono
- Display: `clamp(3.25rem, 8vw, 8.5rem)`, line-height `0.88`
- Section: `clamp(2.5rem, 5vw, 5.5rem)`, line-height `0.98`
- Title: `clamp(1.5rem, 3vw, 2.75rem)`, line-height `1.08`
- Body: `0.9375rem–1.125rem`, line-height `1.7`
- Meta: `0.6875rem–0.75rem`, line-height `1.4`

큰 제목의 강한 자간은 두 줄 이하의 짧은 문장에만 사용한다. 본문은 최대 `46rem` 안에서 읽히게 한다.

### 4.4 Layout

- Container: `--sys-container-max / 100rem`
- Grid: 12 columns
- Gutter: `--sys-gutter / 20–72px`
- Reading width: `--sys-reading-max / 46rem`
- Section space: `--sys-section-space / 96–160px`
- Rule: `1px`, active/selected 강조만 `2px`
- Radius: control `6px`, exceptional surface `12px`

카드는 기본 문법이 아니다. 하나의 독립된 정보 단위이고 클릭 범위가 분명할 때만 사용한다. 반복 목록은 shadow보다 rule과 spacing으로 구분한다.

## 5. Component contract

공용 컴포넌트는 모양이 아니라 다음 상태 계약을 가진다.

| 상태 | 필수 기준 |
| --- | --- |
| Default | 구조와 핵심 행동이 즉시 구분됨 |
| Hover | 색 또는 rule 한 단계 변화, 레이아웃 이동 없음 |
| Focus | 2px `--sys-focus`, `:focus-visible` 사용 |
| Disabled | 조작 불가와 이유가 색 이외 방식으로도 전달됨 |
| Loading | 원래 크기를 보존하고 `aria-busy` 제공 |
| Empty | 무엇이 비었고 다음에 무엇을 할지 안내 |
| Error | 원인 가까이에 해결 행동과 함께 표시 |

Control 높이는 `36 / 44 / 52px`, 텍스트–아이콘 간격은 `8px`을 기준으로 한다. 아이콘 단독 버튼에는 접근 가능한 이름이 필요하다.

## 6. Page grammars

### Home / Brand scene

`첫인상 → 실제 증거 → 다음 행동`

- 밀도는 낮음에서 중간으로 상승한다.
- 한 viewport의 시각적 주인공은 하나다.
- signature motion은 첫인상 또는 핵심 전환 한 장면에만 사용한다.

### Docs / Reading system

`탐색 → 이해 → 실행`

- 좌측 탐색, 제한된 본문 폭, 선택적 우측 목차를 사용한다.
- 코드와 다음 행동은 본문 흐름 안에 둔다.
- 모션은 검색, 펼침, 현재 위치 같은 탐색 상태에만 사용한다.

### Wiki / Directory

`필터 → 비교 → 상세`

- 사람과 메타데이터가 주인공이다.
- 고정 가능한 필터 rail과 조밀한 목록을 사용한다.
- 카드 장식보다 비교 가능한 필드 순서를 유지한다.

## 7. Motion

| Token | Duration | Use |
| --- | --- | --- |
| `--sys-motion-fast` | 160ms | hover, press, focus |
| `--sys-motion-state` | 260ms | tab, filter, compact reveal |
| `--sys-motion-layout` | 420ms | panel과 layout 변화 |
| `--sys-motion-scene` | 760ms | 한 번뿐인 signature scene |

- 진입: `--sys-ease-enter`
- 퇴장: `--sys-ease-exit`, 진입보다 짧게
- 기본 bounce/overshoot 금지
- `prefers-reduced-motion`에서는 이동을 제거하고 opacity 변화만 남긴다.
- 스크롤을 막는 연출은 핵심 서사가 있을 때만 Candidate/Lab에서 검증한다.

## 8. Governance

### Core

두 개 이상 실제 화면에서 반복되고, 상태·접근성·모바일 기준까지 정의된 규칙.

### Candidate

한 화면에서 유효하지만 다른 문맥과 edge case 검증이 필요한 패턴.

### Lab

WebGL, hero motion, 새로운 입력 방식처럼 실험 목적이 강하고 fallback이 아직 완성되지 않은 표현.

승격 전 체크:

- 실제 콘텐츠와 긴 한국어 문자열로 검수했는가
- 320px, tablet, desktop, wide에서 읽히는가
- 키보드와 focus 흐름이 완전한가
- loading, empty, error가 있는가
- Canvas와 Sheet의 역할이 혼동되지 않는가
- 모션 없이도 의미가 전달되는가
- 기존 token 역할과 중복되지 않는가

## 9. Migration

기존 페이지를 한 번에 재작성하지 않는다. 새 작업은 `--sys-*` 계약을 사용하고, 기존 코드를 수정하는 범위 안에서만 점진적으로 이전한다.

- `--color-paper` → `--sys-canvas`
- `--color-sheet` → `--sys-sheet`
- `--color-accent` → `--sys-action`
- `--color-accent-soft` → `--sys-action-soft`

기존 `--color-*`는 현재 화면을 보호하기 위한 내부 값이다. 공용 컴포넌트와 새 페이지가 직접 의존해야 할 공개 계약은 `--sys-*`다.