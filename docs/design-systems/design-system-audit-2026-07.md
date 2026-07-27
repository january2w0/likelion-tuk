# LIKELION TUK 디자인 시스템 감사 · 2026.07

- 감사일: 2026-07-27
- 범위: 현재 `/design-system`, `/design-system/lab`, Home, Docs, Wiki와 `main` 브랜치의 디자인 시스템
- 내부 기준: [`DESIGN_REFERENCES.md`](../../DESIGN_REFERENCES.md), [`high-quality-design-system-requirements.md`](./high-quality-design-system-requirements.md)
- 외부 기준: [Atlassian Design System](https://atlassian.design/), [Vercel Geist](https://vercel.com/geist/introduction), [Base UI Docs](https://base-ui.com/react/overview/quick-start), [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)

## 1. 결론

새 Home·Docs·Wiki는 이전보다 훨씬 선명한 디자인 방향을 만든다. 공통적으로 큰 한글 타이포, 얇은 규칙선, 차가운 cyan 계열, 낮은 radius, 실제 콘텐츠 중심 위계를 사용한다. 각각은 다음과 같은 강한 역할을 갖는다.

- Home: 기억에 남는 브랜드 장면과 시각적 자극
- Docs: 절제되고 밀도 높은 기술 문서 작업면
- Wiki: 기하학적 인물 표식과 탐색 리듬

문제는 v2 디자인 시스템이 이 좋은 방향을 설명하는 데 집중하면서, 이전 Core가 갖고 있던 컴포넌트 목적·해부·상태·접근성·금지 조건을 너무 많이 생략했다는 점이다. 반대로 이전 Core는 문서 완결성은 높았지만 존재하는 컴포넌트를 거의 모두 표준으로 취급했고, glass·gradient·glow 언어와 현재의 Technical Editorial 사이 경계가 느슨했다.

이번 고도화의 판단은 **실사용 횟수보다 정제도와 체계 완결성을 우선**한다. 현재 세 페이지는 신뢰도 높은 디자인 스터디이지만 확정본은 아니다. 사용 근거는 채택 여부를 돕는 보조 자료이며, 미감과 품질의 대리 지표로 쓰지 않는다.

Core의 목표는 “현재 route에서 이미 쓰인다”가 아니다. 실제 Home·Docs·Wiki의 좋은 요소를 교체했을 때 품질이 유지되거나 더 좋아져야 한다. 방향만 비슷하고 정렬·색 역할·콘텐츠 예외·상태 디테일이 부족하면 사용 여부와 관계없이 Core 미달이다.

## 2. 평가 우선순위

`DESIGN_REFERENCES.md`의 활용 원칙을 다음 순서로 적용한다.

| 우선 | 기준 | 판단 역할 |
| --- | --- | --- |
| 1 | Atlassian · Geist | 토큰, 컴포넌트 상태, 접근성, 문서 구조의 신뢰 기준 |
| 2 | Vercel · Resend · Linear | 절제된 구조, 정보 위계, 개발자 제품의 정교함 |
| 3 | Base UI · Vercel Docs | 라이브 예제, anatomy, 상태, 코드와 설명의 균형 |
| 4 | Antigravity · Studio Dumbar · Unseen | 히어로·쇼케이스 한 장면의 강한 그래픽과 모션 |

레퍼런스의 표현을 한 화면에 섞지 않는다. 공통 UI는 1·2번 계열의 차분함을 사용하고, 4번 계열의 자극은 목적이 분명한 한 장면에만 둔다.

### 정제도 평가 렌즈

1. **Clarity** — 첫 시선에 정보 순서와 다음 행동이 읽히는가
2. **Precision** — 정렬, 간격, 글자, 선, 상태에 우연한 값이 남아 있지 않은가
3. **Character** — LIKELION TUK만의 기억점이 분명한가
4. **Restraint** — 강한 자극이 다른 정보와 경쟁하지 않고 집중되는가
5. **System completeness** — 상태, 반응형, 접근성, 콘텐츠 예외까지 설명하는가

## 3. 화면 근거

### Step 1 · Home — 건강도: 강한 방향, 세부 정제 필요

![Home 화면](./audit-2026-07-assets/01-home.png)

강점은 명확하다. 대형 한글 타이포와 별빛 장면이 viewport를 소유하고, 내비게이션과 보조 행동은 낮은 대비로 물러난다. Antigravity·Studio Dumbar 계열의 자극을 한 장면에 제한한다는 내부 원칙과 잘 맞는다.

남은 과제는 히어로 이후다. 프로젝트·활동·지원 영역의 배경 경계와 섹션 간 여백이 서로 다른 구조처럼 보이는 순간이 있었고, 강한 첫 장면에서 실제 콘텐츠로 넘어가는 리듬을 더 엄격히 통일할 필요가 있다. 이 문제는 Home의 장면 자체를 Core로 만들기보다 `Local signature`로 유지해야 하는 이유다.

### Step 2 · Docs — 건강도: 정제도 높음, 밀도 보정 필요

![Docs 화면](./audit-2026-07-assets/02-docs.png)

좌측 탐색, 본문, 우측 TOC의 3열 구조가 기술 문서의 용도를 즉시 설명한다. 큰 제목과 낮은 채도의 다크 표면, 얇은 경계는 Vercel Docs·Base UI·Resend 계열과 가장 가까운 현재 구현이다.

다만 기존 v2의 `Canvas / Sheet = Dark / Light` 이분법으로는 이 화면을 설명하기 어렵다. Docs는 밝은 Sheet가 아니라 **다크한 Workbench**다. 좌측 탐색·본문·TOC의 폭과 대비가 모두 강해지는 구간에서는 본문의 주도권이 약해질 수 있으므로, 읽기 폭과 보조 열 대비를 토큰 수준에서 더 정교하게 제한해야 한다.

### Step 3 · Wiki — 건강도: 고유성 높음, 의미 체계 보완 필요

![Wiki 화면](./audit-2026-07-assets/03-wiki.png)

사진 없이도 이니셜과 기하학적 선으로 사람을 구별하는 방식은 고유하고 기억에 남는다. 밝은 Sheet, 고정 탐색 열, 반복 그리드의 조합은 Cosmos·NTS의 탐색 리듬과 Atlassian 계열의 데이터 명료성을 잘 연결한다.

반복 자극이 강한 만큼 이름 길이, 사진 유무, 역할 배지, 작은 화면까지 같은 식별 체계가 유지되는지 검증이 필요하다. 운영진 yellow가 status인지 장식인지 모호해질 수 있으므로 모집용 Signal Yellow와 의미를 분리해야 한다. 상세 화면의 과도한 상단 여백과 구획 사이 검은 seam도 공통 surface 계약이 부족했던 사례다.

### Step 4 · 이전 Lab — 건강도: 격리는 좋음, 분류가 혼합됨

![기존 Lab 화면](./audit-2026-07-assets/04-lab-before.png)

강한 실험을 production 기준과 분리한 판단은 옳다. 다만 Candidate 컴포넌트와 고변동성 Motion·Mesh·Composite 실험이 한 흐름에 섞여 있고, Core로 돌아가는 CTA가 중복된다. Lab은 저품질 보관함이 아니라 **시각적 자극과 기술 선택의 변동성을 검증하는 공간**으로 정의하고, Candidate를 별도 그룹으로 먼저 보여주는 편이 정확하다.

## 4. 이전 Core / Lab 분리 평가

### 이전 구조에서 좋았던 것

- Brand, Foundation, Button, Input, Tabs, Badge, Card, Navigation, Avatar, Empty, Link, Feedback, Product Pattern, Governance를 실제 specimen과 함께 문서화했다.
- loading·empty·error·success·destructive 같은 상태를 독립된 품질 항목으로 다뤘다.
- Core / Candidate / Lab / Reject라는 승격 사고방식을 이미 갖고 있었다.
- 반응형, 접근성, 페이지 문법을 컴포넌트 외부의 시스템 문제로 인식했다.

### 이전 구조에서 좋지 않았던 것

- 컴포넌트가 존재한다는 사실과 Core 자격을 혼동했다.
- 범용 Card, Avatar, Dashboard 조합까지 같은 무게로 노출해 제품 문법보다 라이브러리 목록에 가까워졌다.
- glass, gradient, glow, mesh가 현재의 절제된 Technical Editorial보다 앞서 보였다.
- 시각적 실험과 일반적인 상호작용 기준의 경계가 느슨했다.

### v2에서 좋아진 것

- Technical Editorial이라는 단일 방향을 세웠다.
- 큰 한글 타이포, 얇은 rule, 직선형 구조물, 차가운 표면으로 세 페이지를 연결했다.
- 실제 프로젝트·문서·사람을 장식보다 앞세웠다.
- 실험적 모션을 Lab으로 격리했다.

### v2에서 생략되거나 잘못 단순화된 것

- 컴포넌트별 목적, anatomy, variant, 상태, 접근성, 금지 조건이 사라졌다.
- 실제처럼 보이지만 동작하지 않는 mock control이 Core 예시가 됐다.
- Surface를 `Canvas / Sheet = Dark / Light`로 단순화해 다크 Docs 작업면을 설명하지 못했다.
- 하나의 cyan 값을 action fill·link text·border·information status에 함께 써서 색의 역할과 강조도가 뒤섞였다.
- 전역 Light/Dark alias를 혼합 표면 안에서도 그대로 사용해 Sheet의 deep blue와 Workbench의 pale cyan이 구분되지 않았다.
- Home·Docs·Wiki 미니 mockup이 현재 route를 확정된 페이지 문법처럼 보이게 했다.
- Core 승격을 실제 route 사용 횟수에 지나치게 연결했다.
- positive·warning·danger와 모집용 Signal Yellow의 의미가 분리되지 않았다.

### 색과 표본을 다시 보정한 기준

- Geist의 `component background → border → high-contrast background → text/icon` 단계와 Atlassian의 `property × role × emphasis × state` 구조를 적용했다.
- immutable brand palette를 `bold / accent / on-bold / on-accent`로 분리하고, `data-surface="sheet|workbench|stage"`가 component slot에 값을 매핑한다.
- Workbench의 대표 행동은 Docs와 같은 pale cyan, Sheet의 대표 행동은 Home·Wiki와 같은 deep blue를 사용한다.
- neutral이 큰 surface와 대부분의 text를 담당하고, 브랜드 cyan은 대표 행동·선택·focus에만 쓴다.
- information·positive·warning·danger는 작은 indicator·Badge·message에만 쓰고 큰 stripe나 panel fill로 확장하지 않는다.
- Button size 시편은 neutral outline로 표시해 색이 geometry 비교를 방해하지 않게 했다.
- 거대한 단일 Empty와 설명용 Dialog wireframe을 실제 밀도의 3가지 result state와 실제 dialog trigger 표본으로 교체했다.

### `main` 브랜치와 현재 구조 비교

`main`의 디자인 시스템은 13개 specimen 섹션과 별도 `_data/tokens.ts`를 가지고 있었다. 현재 방향을 평가할 때 버릴 대상이 아니라, 문서 완결성을 회수할 근거로 사용했다.

| 기준 | `main`에서 좋았던 점 | 현재에서 좋아진 점 | 이번 보강 |
| --- | --- | --- | --- |
| 값 | color·spacing·type·elevation·radius·motion·breakpoint의 정확한 값 표 | Stage·Workbench·Sheet와 semantic role이 현재 화면 의도에 더 잘 맞음 | `tokens.css`를 단일 public authority로 두고 exact value 표 복구 |
| UI | Button·Field·Tabs·Badge·Table·Dialog 등 실제 공용 컴포넌트 specimen | 목적·anatomy·avoid와 Core/Candidate/Local 경계가 더 명확함 | 8개 live source specimen과 구현 정합성 표 추가 |
| 상태 | disabled·busy·invalid·empty·error·loading·destructive 상태가 풍부함 | 상태를 시각 방향과 lifecycle 판단에 연결함 | 탭 선택, invalid field, busy button, empty, dialog focus return을 실제 동작으로 검증 |
| 반응형 | breakpoint별 변화가 표로 명시됨 | route별 surface와 읽기 리듬을 더 섬세하게 설명함 | `320px`부터 `1280px+`까지 범위와 필수 reflow를 다시 고정 |
| 구조 | 폭넓은 component catalog | Technical Editorial과 Route Study로 방향이 선명함 | 운영 원칙은 뒤로 보내고 값·UI·상태를 앞의 기준 문서로 승격 |

`main`에서 그대로 가져오지 않은 것도 분명하다.

- `_data/tokens.ts`가 CSS와 같은 값을 다시 소유하는 구조는 drift 위험이 있으므로 복구하지 않았다.
- 범용 Card, Avatar, Dashboard 조합을 모두 Core로 보는 분류는 사용하지 않았다. Card는 Legacy, Avatar는 Candidate로 명시했다.
- Midnight Ice showcase의 glass·mesh·gradient·glow는 공용 기준이 아니라 현재의 절제된 Technical Editorial과 충돌하므로 Core에서 제외했다.
- 섹션 수가 많다는 사실을 완결성으로 보지 않았다. 실제 값, 실제 source, 상태 계약을 검증할 수 있는지가 기준이다.

## 5. 고도화된 구조

### Surface modes

| 모드 | 역할 | 대표 스터디 |
| --- | --- | --- |
| Stage | 낮은 밀도, 몰입, 브랜드 장면 | Home hero, showcase |
| Workbench | 다크한 도구 표면, 높은 정보 밀도 | Docs, console, admin |
| Sheet | 밝은 읽기·기록·비교 표면 | Wiki, record, editorial detail |

이 세 모드는 전역 theme가 아니라 콘텐츠 재질이다. 같은 route 안에서도 목적이 바뀌면 surface가 전환될 수 있다.

### Core

사용량과 무관하게 정제된 화면을 만들기 위해 필요한 공통 기반이다.

- Foundations: surface/color, type/content, grid/spacing, rule/radius/depth, iconography, state motion, accessibility/responsive
- Components: Action/Link, Field/Input, Selection/Tabs, Status/Badge, Feedback/Empty, Navigation/Wayfinding, Surface/Panel
- Candidate component: Identity/Avatar

각 Core 문서는 최소한 `목적 → anatomy → states → reference → avoid → source`를 포함한다.

### Candidate

미감과 목적은 신뢰할 수 있지만 범용성이나 edge case가 열려 있는 패턴이다. Docs 3열 shell, Wiki 기하학적 identity, route별 detail layout이 여기에 속한다.

### Lab

강한 자극과 기술 실험을 검증한다. WebGL, scene transition, mesh, coverflow, 복합 모션이 해당한다. Lab은 완성도가 낮다는 뜻이 아니라 fallback·성능·맥락에 따라 선택이 달라지는 **높은 변동성**을 뜻한다.

### Local

Home signature scene과 모집용 Signal Yellow처럼 특정 장면의 고유한 서명이다. 품질이 높아도 공통화하지 않는다.

### Reject

- 모든 콘텐츠를 같은 radius·shadow에 넣는 Universal Card
- 실제 control처럼 보이지만 동작하지 않는 specimen
- 한 viewport에서 경쟁하는 여러 autoplay 자극
- 상태·분류·캠페인 의미를 한 badge 색으로 섞는 패턴

## 6. 품질 게이트

Core 승격은 다음 순서로 판단한다.

1. 레퍼런스 역할과 정합한가
2. 형태와 의미가 일치하는가
3. surface·rule·radius·color 재질이 한 체계인가
4. 정렬·간격·타입·경계가 정교한가
5. 기억점이 분명하고 다른 정보와 경쟁하지 않는가
6. focus·loading·empty·error·reduced motion·responsive가 완결됐는가
7. 실제 화면 검증이 판단을 보강하는가

7번은 보조 근거다. “두 route에서 사용됐다”는 사실만으로 Core가 되지 않으며, “아직 사용되지 않았다”는 사실만으로 좋은 표준 컴포넌트를 Reject하지 않는다.

### 대체 품질 판정

| 등급 | 판단 | Core 처리 |
| --- | --- | --- |
| Replacement-ready | 실제 route의 좋은 요소를 교체해도 색·밀도·디테일·상태 품질이 같거나 높음 | Core |
| Direction + detail | route 방향과 일치하고 장문·상태·반응형까지 완결되어 바로 적용 가능 | Core |
| Direction-only | 색과 외곽만 비슷하고 실제 문맥·예외·정렬 디테일이 부족함 | Candidate 또는 재설계 |

현재 사용량은 이 판정 뒤에 보는 증거다. 시각적으로 그럴듯하지만 실제 화면의 정교함을 대체하지 못하면 Core specimen으로 남기지 않는다.

## 7. 이번 반영 범위

- Surface를 Stage / Workbench / Sheet로 확장
- positive / warning / danger를 모집용 Signal Yellow와 분리
- 실제로 동작하는 Core control specimen으로 교체
- Core component contract를 실제 source·variant·size·정확한 수치·필수 상태 중심으로 복구
- Home·Docs·Wiki를 확정 grammar가 아닌 감사 문서의 Route Study로 기록
- Core / Candidate / Lab / Local / Reject의 의미를 정제도 중심으로 재정의
- Candidate와 Lab을 Lab 페이지에서 분리해 표시
- 레퍼런스 정합성과 시각적 정제도를 우선하는 7단계 품질 게이트 추가
- spacing·control·radius·icon·rule·shadow·motion·breakpoint의 정확한 값과 사용 범위 추가
- Button·Input·Tabs·Badge·Empty·Link·Table·AlertDialog를 공용 source에서 직접 렌더링
- Badge의 neutral·information·positive·warning·danger variant를 실제 공용 API에 추가
- 공용 Tabs를 pill이 아닌 rule-based selection 표준으로 정제하고 기존 Archive override 회귀 확인
- AlertDialog의 overlay·radius·shadow·motion·z-index를 `--sys-*`에 연결
- Home·Wiki의 직선형 control을 Core geometry로 확정하고 Docs의 `6px` 곡률은 Workbench 내부 전용 token으로 격리
- 작은 swatch 표를 Light/Dark 값과 실제 전경·경계·focus를 비교할 수 있는 semantic color atlas로 교체
- 2열 component catalog를 실제 surface, live state, 높이 치수선과 anatomy가 보이는 전폭 specimen으로 재구성
- 중첩된 `<main>` landmark와 `EmptyDescription`의 `<div>`/`<p>` 불일치를 수정
- 구현 정합성 표에서 Avatar는 Candidate, 범용 Card는 Legacy로 명시
- Core 본문을 `Foundation / Components / Behavior` 세 축으로 축소하고 Direction·reference tier·route 평가·lifecycle·quality gate·decision log는 감사 문서로 이동
- Display부터 Code까지 9개 composite type role과 `2–144px` spacing scale을 실제 public token으로 고정
- Button 6 variant와 5개 높이, Input·Tabs·Badge·Empty·Link·Table·Dialog의 padding·type·radius·motion 값을 실제 구현과 함께 명시
- 시편의 `font: inherit`가 공용 Button·Input type token을 덮어쓰던 문제를 제거하고, Button `14/20·600`, Input `14/20·400` 렌더링을 계산값으로 재검증
- Empty·Table·AlertDialog에 남아 있던 shadcn 기본 type·radius·transition 값을 `--sys-*` 계약으로 정렬
- 390px과 768px에서 hero 줄바꿈, horizontal index, button wrap, table 자체 overflow와 page horizontal overflow 부재를 확인
- shadcn의 조합 규칙을 따라 Input 예제를 실제 `Field / FieldLabel / FieldDescription / FieldError` 구조로 교체하고 오류 message 중복을 제거
- Button Secondary를 16% fill·42% rule로 낮춰 Primary와 위계를 분리하고 press scale을 1px translate로 교체
- focus 가능한 비활성 Button은 수동 `aria-disabled` 대신 Base UI의 `disabled + focusableWhenDisabled`로 조작 차단과 focus 유지를 함께 보장
- 공용 `TextLink / ExternalTextLink`를 추가해 44px hit area·underline·새 창 표준을 실제 source로 고정
- 정적 Badge와 TableRow의 의미 없는 transition·hover를 제거하고 링크 Badge와 `interactive` TableRow에만 반응을 허용
- Table body row를 계산값 기준 정확한 `48px`로 고정하고, cell은 장문에서 줄바꿈하도록 변경
- AlertDialog에 `variant / size` API, compact 44px action, max-height·content scroll, 취소 초기 focus와 focus return을 적용
- 정적 Core specimen 전체의 `use client`를 제거하고 Tabs·AlertDialog만 작은 client island로 분리

### Core 03 · 1차 고도화 기록

![고도화된 Core 첫 화면](./audit-2026-07-assets/05-core-after.png)

### 동작하는 컴포넌트 상태

![검색 빈 결과와 focus 상태](./audit-2026-07-assets/08-component-empty-state.png)

### 반영 후 Candidate & Lab

![Candidate와 Lab 분리 화면](./audit-2026-07-assets/13-lab-after.png)

## 8. 증거 한계

이번 시각 감사는 캡처된 기본 viewport와 현재 코드 상태를 기준으로 한다. 구현 후 브라우저에서 Tabs 선택과 panel 연결, AlertDialog의 초기 focus·취소·focus return, Button·Input 계산값, 390px·768px reflow, 기존 Archive·Projects 회귀를 확인했다. TypeScript, 변경 파일 ESLint, CSS Module 참조, Next production build도 함께 검사한다.

다만 스크린 리더의 실제 발화 품질, 모든 키보드 순서, 극단적인 실제 콘텐츠 길이, 저사양 GPU 성능, `320px` 실기기 reflow까지 확정한 것은 아니다. 이 항목은 해당 route가 확정본에 가까워질 때 별도 QA 대상으로 유지한다.
