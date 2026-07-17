# 고품질 디지털 제품 디자인 기준

이 문서는 특정 사이트의 스타일을 복제하기 위한 문서가 아니다.  
목표는 professional하고 dynamic하지만 산만하지 않은 화면, 시각 자극은 충분하지만 인지부하는 낮은 화면, AI가 만든 것처럼 보이는 generic/slop 디자인을 피하는 기준을 세우는 것이다.

좋은 디자인은 효과를 많이 넣은 화면이 아니다.  
좋은 디자인은 제품의 핵심 행동을 빠르게 이해시키고, 실제 제품이 작동하는 느낌을 주며, 화면 전체를 의도적으로 채운다.

## 먼저 이것만 본다

디자인을 검토할 때는 아래 5가지를 먼저 본다.  
여기서 흔들리면 색, radius, shadow, animation을 다듬어도 고급스러운 화면이 되기 어렵다.

1. 실제 제품 표면이 보이는가?
2. 입력, 상태, 결과 중 최소 2개가 보이는가?
3. 강한 visual은 한 장면으로 제한되어 있는가?
4. 밀도는 장식이 아니라 실제 정보에서 나오는가?
5. 페이지 타입에 맞는 우선순위가 지켜지는가?

```text
화려한 화면보다 먼저 확인할 것:
사용자가 무엇을 할 수 있고, 지금 어떤 상태이며, 결과가 어디에 있는가?
```

## 이 문서의 역할

이 문서는 색상, 폰트, 컴포넌트 명세서가 아니다.  
제품 화면을 만들기 전에 다음을 판단하는 품질 기준이다.

- 화면이 제품의 핵심 행동을 바로 보여주는가?
- 화면은 충분히 채워져 있지만 무엇을 봐야 하는지 명확한가?
- visual effect, motion, 3D, gradient가 정보 구조를 돕는가?
- 실제 제품처럼 사용할 수 있는 데이터, 상태, 피드백이 보이는가?
- AI가 만든 것 같은 generic SaaS 화면으로 보이지 않는가?

PostHog, Raycast, Clay, Vercel, Expo, Composio, Miro, Lovable, Together AI의 홈, 제품, 문서, 템플릿/스토어 성격 페이지에서 반복적으로 보이는 패턴을 기준으로 정리했다.

## 제작 전에 정할 것

화면을 만들기 전에 아래 6가지를 먼저 정한다.  
이 결정 없이 visual effect부터 넣으면 대부분 generic한 화면이 된다.

1. Product mechanism  
   사용자가 무엇을 입력하거나 조작하고, 시스템이 무엇을 처리하며, 어떤 결과가 돌아오는가?

2. Primary surface  
   이 제품의 대표 표면은 command, canvas, table, dashboard, editor, docs, gallery, workflow 중 무엇인가?

3. Signature moment  
   기억에 남길 장면은 무엇인가? hero visual, product screenshot, command interaction, animated workflow, data transformation, code execution, 3D object 중 하나만 고른다.

4. Evidence  
   화면의 주장을 무엇으로 증명할 것인가? 실제 데이터, 고객, 사용량, 성과 수치, 최근 활동, code example, 상태 변화 중 하나 이상이 필요하다.

5. Motion role  
   motion은 entrance, scroll progression, content switch, hover affordance, state feedback 중 어떤 역할을 맡는가?

6. Material rule  
   canvas, surface, accent, media language, signature effect를 제한한다. 한 화면에서 여러 재료가 경쟁하면 실패다.

## 좋은 화면의 6가지 조건

### 제품이 움직이는 장면을 가진다

한 줄 기준:  
사용자가 무엇을 조작하고, 시스템이 무엇을 처리하며, 어떤 결과가 나오는지 보여야 한다.

왜 중요한가:  
추상적인 hero, glass card, icon grid는 처음에는 그럴듯하지만 제품 기억을 만들지 못한다. 실제 제품처럼 보이는 화면은 사용자가 다음에 무엇을 할지 알 수 있다.

통과 신호:

- input: 검색어, prompt, command, form, filter, selected item
- operation: table update, code run, auth step, generation, deploy, routing, collaboration
- state: loading, selected, empty, disabled, permission, error, success
- output: result, generated page, metric, saved item, published artifact, synced data

실패 신호:

- 큰 headline과 gradient만 있고 제품 행동이 없다.
- mock browser 안에 실제 데이터가 없다.
- badge와 icon은 많은데 사용자가 뭘 할 수 있는지 모르겠다.

LIKELION에서는:  
프로젝트 카드라면 프로젝트명, 팀, 트랙, 검수 상태, 산출물 링크가 visual보다 먼저 읽혀야 한다.

### 강한 visual은 하나의 signature로 제한한다

한 줄 기준:  
한 viewport에서 가장 먼저 기억나는 장면은 하나여야 한다.

왜 중요한가:  
좋은 페이지도 강한 시각 효과를 쓴다. 다만 효과가 서로 경쟁하지 않는다. signature visual은 기억을 만들고, supporting system은 이해를 만든다.

가능한 signature:

- command/search interaction
- canvas/board surface
- real product screenshot
- animated workflow
- code execution panel
- data table transforming into result
- distinctive 3D/illustration
- strong editorial typography

통과 신호:

- 이 장면이 제품 행동과 무슨 관계인지 한 문장으로 말할 수 있다.
- 강한 hero를 썼다면 다음 섹션은 실제 product surface로 안정시킨다.
- gradient, glow, mesh, 3D, mock browser, typing motion 중 주인공은 하나다.

실패 신호:

- mesh, glow, blur, mock browser, typing, badge, icon, card shadow가 동시에 같은 강도로 말한다.
- 장면을 제거해도 제품 설명이 그대로다.
- 모든 섹션이 각자 hero처럼 보인다.

LIKELION에서는:  
mesh/gradient는 hero 또는 artifact fallback에만 쓰고, project/member/archive 반복 카드에는 강한 장식을 쓰지 않는다.

### 화면은 채우되 시선은 단순하게 둔다

한 줄 기준:  
화면은 비어 보이지 않아야 하지만, 사용자가 어디를 봐야 하는지는 더 단순해져야 한다.

왜 중요한가:  
고급 사이트는 화면이 비어 보이지 않는다. 하지만 밀도는 그림자, blur, badge 개수로 만드는 것이 아니라 실제 정보로 만든다.

좋은 밀도:

- 실제 항목명: 프로젝트명, 멤버명, 세션명, 문서명, 기술 스택
- 실제 상태: 검수 중, 공개됨, 권한 없음, 저장됨, 연결됨
- 실제 숫자: 기수, 날짜, 참여 인원, 자료 개수, 수정일
- 실제 분류: 트랙, 세션, 카테고리, 역할, workflow step
- 실제 다음 행동: 제출하기, 링크 복사, 문서 열기, 멤버 초대, 검수하기

실패 신호:

- 의미 없는 pill badge가 반복된다.
- 같은 card layout을 이름만 바꿔 반복한다.
- icon이 많지만 선택 기준이 없다.
- 비어 보이는 공간을 glow와 blur로 채운다.

LIKELION에서는:  
프로젝트명, 기수, 트랙, 세션 날짜, 멘토, 산출물, 권한, 수정일, 검수 상태, 외부 링크가 밀도의 재료가 되어야 한다.

### Motion은 정보의 순서를 만든다

한 줄 기준:  
동적인 디자인은 움직임이 많은 디자인이 아니라, 움직임이 이해 순서를 돕는 디자인이다.

왜 중요한가:  
motion은 분위기를 만드는 장식이 아니라 entrance, progression, affordance, feedback의 역할을 맡아야 한다.

좋은 motion:

- entrance: headline, proof, visual이 순서대로 등장한다.
- scroll: workflow가 다음 단계로 진행된다.
- hover: 클릭 가능성과 깊이만 알려준다.
- tab: 실제 콘텐츠가 바뀐다.
- feedback: copy, deploy, save, success, error 상태가 즉시 보인다.

Motion budget:

```text
hero entrance: 1개
section reveal pattern: 1개
continuous ambient motion: 화면당 1개 이하
hover behavior: component별 1개
modal/dialog transition: 1개
```

실패 신호:

- 모든 카드가 각각 떠오른다.
- hover마다 scale, glow, blur, rotate가 동시에 발생한다.
- 정보를 늦게 보여주는 scroll animation을 쓴다.
- reduced motion에서 의미가 사라진다.

LIKELION에서는:  
저장, 복사, 제출, 검수, 권한 변경처럼 실제 상태가 바뀌는 순간에 motion을 우선 배정한다.

### Visual material은 적게 쓴다

한 줄 기준:  
고품질 화면은 재료 수가 적고 사용 규칙이 명확하다.

왜 중요한가:  
강한 재료가 많아질수록 화면은 비싸 보이는 대신 불안정해진다. 좋은 visual system은 어느 재료가 기본이고 어느 재료가 예외인지 분명하다.

정해야 할 것:

- canvas: dark, light, editorial, workspace 중 하나
- surface: flat, bordered, glass, material 중 기본값 하나
- accent: primary 1개, secondary 1개 이하
- media language: product screenshot, diagram, illustration, 3D 중 우선순위
- signature effect: mesh, glow, grid, texture, motion 중 하나

통과 신호:

- primitive 기본값은 조용하다.
- 강한 효과는 hero, campaign, artifact fallback에만 쓰인다.
- 같은 섹션 안에서 radius, shadow, border, color 규칙이 유지된다.

실패 신호:

- generic purple/blue gradient와 의미 없는 glow가 기본값처럼 반복된다.
- 같은 화면에서 glass, solid, mesh, heavy shadow가 경쟁한다.
- Core primitive와 Lab effect가 같은 시각 언어처럼 보인다.

LIKELION에서는:  
기본 표면은 glass보다 bordered dark panel을 우선하고, cyan/teal accent는 상태와 행동을 보여주는 곳에 제한적으로 쓴다.

### Copy도 화면 품질이다

한 줄 기준:  
좋은 카피는 멋진 말보다 구체적인 물체와 행동을 말한다.

왜 중요한가:  
레퍼런스 사이트의 headline은 추상적인 경우도 있지만, supporting copy와 주변 UI가 바로 구체화한다. 강한 문장을 쓰고 싶다면 같은 viewport 안에 그 문장을 증명하는 실제 표면이 있어야 한다.

좋은 카피:

- headline은 제품 행동 또는 결과를 말한다.
- supporting copy는 누구에게 어떤 변화가 생기는지 말한다.
- CTA는 동사와 대상을 함께 말한다.
- card title은 카테고리가 아니라 선택 기준을 말한다.
- empty/error는 다음 행동을 말한다.

나쁜 예:

```text
혁신적인 AI 기반 플랫폼
더 나은 경험을 시작하세요
최고의 솔루션을 제공합니다
자세히 보기
```

좋은 예:

```text
프로젝트를 공개하고 팀의 산출물을 모으세요
문서를 열어 이번 세션의 결정 사항을 확인하세요
멤버를 초대하고 역할을 배정하세요
```

LIKELION에서는:  
"상상을 현실로"보다 "프로젝트를 검색하고 검수 상태를 확인합니다"가 더 강하다.

## 페이지 타입별 기준

### Homepage

주인공:  
정체성, 대표 product surface, proof.

반드시 보여줄 것:

- 한 문장으로 설명되는 product mechanism
- 하나의 signature visual
- primary/secondary CTA
- 실제 product surface 또는 workflow preview
- proof: 고객, 수치, 최근 활동, 신뢰 지표 중 하나

통과 신호:

- 첫 viewport에는 `headline`, `supporting copy`, `primary CTA`, `representative visual`, `proof` 중 최소 4개가 있다.
- representative visual은 제품 행동과 연결된다.
- 첫 화면 또는 다음 섹션에서 `입력/조작 -> 상태/처리 -> 결과/증거` 중 최소 2개가 보인다.

실패 신호:

- 추상 gradient만 있고 실제 제품 행동이 없다.
- logo cloud, badge, glow가 신뢰를 대신한다.
- hero와 다음 섹션의 제품 언어가 다르다.

### Product / Feature

주인공:  
기능명이 아니라 사용자가 수행하는 일의 순서.

반드시 보여줄 것:

- workflow 단위 섹션
- 실제 UI, 데이터, code, command 중 하나 이상의 product surface
- tab 또는 step이 있다면 명확한 콘텐츠 변화
- 성공 결과 또는 proof

통과 신호:

- 섹션은 `setup -> operate -> inspect -> outcome` 흐름으로 나뉜다.
- mockup에는 실제 데이터, 필터, 상태, 결과가 있다.
- feature icon보다 실제 사용 표면이 먼저 읽힌다.

실패 신호:

- feature card만 나열한다.
- placeholder 문구만 있는 mock browser를 쓴다.
- 모든 기능이 같은 카드 안에서 같은 밀도로 보인다.

### Docs / Developer / Component

주인공:  
찾기, 읽기, 복사, 검증.

반드시 보여줄 것:

- search
- left navigation 또는 strong table of contents
- code example 또는 실제 사용 예시
- props/state/usage rules
- copy feedback, error, permission, loading 같은 실제 상태

통과 신호:

- 문서 화면의 주인공은 navigation, search, code, props, examples다.
- code block은 실제 복사 가능한 예제다.
- 컴포넌트 문서는 variants, states, loading, disabled, error, accessibility, best practices, 금지 조건을 함께 다룬다.

실패 신호:

- 코드 예제가 장식처럼 보인다.
- props와 상태가 본문 아래에 묻힌다.
- 컴포넌트 상태를 하나의 default 예시로만 보여준다.
- docs/component page가 사용 규칙보다 showcase처럼 보인다.

### Store / Template / Customer

주인공:  
예쁜 카드 그리드가 아니라 선택 시스템.

반드시 보여줄 것:

- search/filter/category
- preview thumbnail
- metadata
- owner/source
- usage signal
- clear action

통과 신호:

- 검색과 필터가 페이지의 핵심 조작이다.
- thumbnail은 분위기용 이미지가 아니라 결과물 또는 실제 사용 예시다.
- 카드 정보 구조는 사용자가 비교하고 선택할 수 있게 만든다.

실패 신호:

- 선택 기준 없이 예쁜 카드만 있다.
- 모든 카드 이미지가 stock-like abstract visual이다.
- template/store page가 검색 가능한 database가 아니라 image wall처럼 보인다.

### Admin / Dashboard

주인공:  
숫자 카드가 아니라 기간, 변화, 상태, 다음 행동.

반드시 보여줄 것:

- 기간 또는 scope
- 변화량과 상태
- 예외, 경고, 확인 필요 항목
- 다음 행동

통과 신호:

- 숫자가 무엇을 의미하는지 바로 알 수 있다.
- 경고와 성공 상태가 같은 카드 밀도로 묻히지 않는다.
- 상세 페이지나 처리 액션으로 이어진다.

실패 신호:

- 큰 숫자 카드만 있고 판단 기준이 없다.
- chart가 있지만 다음 행동이 없다.
- 모든 상태가 같은 색과 같은 무게로 보인다.

## Core / Candidate / Lab / Reject 운영 기준

디자인 시스템은 예쁜 화면을 모아두는 곳이 아니다.  
반복 사용해도 되는 기준과 아직 검증 중인 실험을 분리해야 한다.

| 등급 | 의미 | 허용 범위 |
| --- | --- | --- |
| Core | 모든 페이지에서 반복 사용 가능 | 버튼, 입력, 카드, navigation, typography, spacing, state |
| Candidate | 실제 route에 적용하기 전 검증 필요 | project card, member card, docs pattern, dashboard card |
| Lab | 시각 실험 또는 campaign용 재료 | mesh, gradient text, coverflow, heavy glow, mock browser |
| Reject | 제거하거나 다시 설계 | 제품 표면 없이 장식만 있는 패턴, 의미 없는 badge/icon grid |

승격 조건:

- 실제 route에서 사용될 목적이 분명하다.
- default, hover, active, disabled, loading, error, empty 같은 상태가 있다.
- mobile에서 정보 우선순위가 유지된다.
- 접근성, keyboard, reduced motion 기준을 해치지 않는다.
- signature effect 없이도 정보 구조가 성립한다.

사용 제한:

- mesh, gradient text, heavy glow, mock browser, coverflow는 Lab으로 둔다.
- 한 화면에 Lab 요소는 하나만 사용한다.
- project/member/archive 반복 카드에는 강한 장식을 쓰지 않는다.
- homepage에 쓰는 요소는 실제 route에서도 같은 톤을 유지해야 한다.
- 브랜드 표면은 실제 산출물의 부재를 가리는 fallback이어야지 대표 visual처럼 반복되면 안 된다.

## AI Slop 방지 체크리스트

다음 중 3개 이상이면 다시 설계한다.

1. 의미 없는 gradient/glow가 카드마다 붙어 있다.
2. 실제 데이터 없는 browser mockup이 반복된다.
3. 모든 섹션이 같은 카드 그리드다.
4. 색은 화려한데 정보 위계가 없다.
5. 아이콘과 badge가 많지만 선택에 도움을 주지 않는다.
6. motion이 상태 변화나 workflow와 연결되지 않는다.
7. abstract image가 제품 설명을 대신한다.
8. headline이 추상적이고 CTA가 generic하다.
9. 모바일에서 정보 우선순위 없이 세로로 쌓이기만 한다.
10. docs/component page가 사용 규칙보다 showcase처럼 보인다.
11. template/store page가 검색 가능한 database가 아니라 image wall처럼 보인다.
12. 디자인 시스템 페이지가 실제 제품 페이지보다 더 화려하다.

다시 조립할 때는 아래 순서를 따른다.

```text
1. 이 화면의 primary surface를 고른다.
2. 사용자가 조작하는 input/filter/action을 배치한다.
3. 처리 중/선택됨/권한 없음/저장됨 같은 state를 붙인다.
4. 결과물, 숫자, 링크, 파일, 날짜 같은 evidence를 붙인다.
5. 마지막에 signature effect를 하나만 허용한다.
```

## LIKELION TUK 적용 기준

LIKELION TUK는 커뮤니티, 프로젝트, 멤버, 문서, 활동 기록을 보여주는 제품이다.  
따라서 "화려한 SaaS 랜딩"보다 "활동이 실제로 쌓이고 탐색되는 제품"처럼 보여야 한다.

Product grammar:

```text
입력: 프로젝트 검색, 멤버 필터, 문서 검색, 세션/이벤트 탐색
처리: 분류, 상태 변화, 참여 기록, 최신 활동, 권한/편집 상태
결과: 프로젝트 산출물, 멤버 프로필, 세션 자료, 문서, 외부 링크
```

Visual thesis:

```text
깊은 dark canvas 위에 cyan/teal accent를 제한적으로 사용한다.
기본 표면은 glass보다 bordered dark panel을 우선한다.
강한 mesh/gradient는 hero 또는 artifact fallback에서만 사용한다.
실제 프로젝트, 멤버, 문서, 세션 데이터가 장식보다 먼저 읽힌다.
```

권장 page pattern:

- Homepage: 정체성, 최근 활동, 프로젝트, 멤버, CTA를 한 흐름으로 연결한다.
- Project list: 산출물, 기술 스택, 팀, 상태가 보이는 탐색형 grid로 만든다.
- Project detail: 문제, 과정, 결과, 팀, 링크가 먼저 읽힌다.
- Member page: 역할, 파트, 프로젝트 참여, 링크를 우선한다.
- Archive: 세션, 이벤트, 자료를 날짜와 필터 중심으로 탐색하게 한다.
- Docs/Wiki: 검색, 목차, 편집 상태, 권한 상태가 있는 지식베이스처럼 만든다.
- Admin/Dashboard: 숫자 카드보다 기간, 변화, 상태, 다음 행동을 보여준다.

최종 원칙:

```text
좋은 디자인은 더 많은 효과가 아니라 더 명확한 장면이다.
화면은 채우되, 사용자가 무엇을 봐야 하는지는 더 단순해져야 한다.
```

## 부록 A. 레퍼런스에서 확인한 차이

아래 관찰은 PostHog, Raycast, Clay, Vercel, Expo, Composio, Miro, Lovable, Together AI의 홈, 제품, 문서, 템플릿/스토어 성격 페이지를 기준으로 정리한다.  
공통점은 "예쁜 컴포넌트"를 많이 보여주는 것이 아니라, 첫 화면부터 제품이 실제로 작동하는 표면을 보여준다는 점이다.

### Visual은 제품 장면이다

고급스럽게 보이는 사이트들은 hero visual을 추상 배경으로 끝내지 않는다.  
대부분 다음 중 하나를 첫 화면 또는 바로 다음 섹션에 배치한다.

- command/search 입력창
- 실제 table, canvas, terminal, dashboard, model list, app preview
- 사용자가 선택할 수 있는 template, extension, model, integration
- output 또는 status가 보이는 workflow
- 실제 숫자, 고객, 사용량, 가격, 성능, 활동 기록

차이는 작지만 결정적이다.

```text
AI 티가 나는 화면:
  "큰 gradient headline + glass card + icon grid + 추상 mockup"

고품질 제품 화면:
  "headline + 사용자가 조작할 표면 + 상태/결과 + 증거"
```

Raycast는 추상 생산성을 말하지 않고 keyboard, command search, extension list, 실제 앱 이름을 전면에 둔다.  
Composio는 "AI agent"라는 추상어를 쓰지만, 바로 tool call, auth, sandbox, execution plan, 200 OK 같은 실행 표면을 보여준다.  
Clay는 GTM을 설명할 때 추상 일러스트보다 enrichment table, provider, sequence, CRM sync처럼 작업 단위를 먼저 보여준다.

### 시각 자극은 하나의 signature다

- Vercel: light canvas, grid, cone/triangle, black CTA처럼 재료 수가 적다.
- Raycast: dark gradient와 command surface를 쓰지만, 중심 장면은 "launcher" 하나다.
- Miro: prompt box와 canvas language가 중심이고, 템플릿 버튼과 협업 avatar가 이를 보조한다.
- Together AI: dark sphere/blue glow가 강하지만, model, GPU, inference, research navigation이 곧바로 따라온다.
- Lovable: gradient hero가 있지만, 핵심은 app prompt input과 생성 결과 gallery다.

따라서 강한 효과 자체가 문제가 아니다.  
문제는 한 화면에서 mesh, glow, blur, mock browser, typing, badge, icon, card shadow가 동시에 같은 강도로 말하는 것이다.

### 페이지 타입마다 톤이 바뀐다

좋은 제품 사이트는 모든 페이지를 같은 visual system으로 밀어붙이지 않는다.

- Homepage: signature visual과 proof가 강하다.
- Product page: workflow, feature sequence, use case가 강하다.
- Docs page: search, left nav, code, props, copy feedback이 강하다.
- Store/template page: search, category, preview, metadata, usage signal이 강하다.
- Customer/proof page: 로고보다 수치, quote, 실제 사용 맥락이 강하다.

이 차이가 없으면 디자인 시스템은 "멋진 카드 묶음"처럼 보인다.  
Core, Candidate, Lab을 분리하는 것도 중요하지만, 더 중요한 것은 페이지 타입별 우선순위가 달라지는 것이다.

### 현재 디자인 시스템에서 AI처럼 보이는 순간

현재 디자인 시스템에서 AI처럼 보이는 순간은 대체로 아래 패턴에서 나온다.

1. 실제 제품 표면보다 specimen frame이 먼저 보인다.
2. 카드 안에 다시 작은 카드, badge, icon, glow가 반복된다.
3. mock screen은 있는데 사용자가 무엇을 입력하고 어떤 결과를 얻는지 약하다.
4. Core primitive와 Lab effect가 같은 시각 언어처럼 보이면 기준과 실험의 위계가 흐려진다.
5. 문서형 페이지인데 search, props/state table, copy feedback, error/permission state보다 showcase preview가 먼저 읽힌다.
6. "브랜드 표면"이 실제 산출물의 부재를 가리는 fallback이 아니라 대표 비주얼처럼 반복된다.

### 레퍼런스별 적용 메모

- PostHog: 제품을 "도구 묶음"으로 보여주지만, 각 도구는 가격, 이벤트, 데이터 소스, SQL, activity feed처럼 실제 운영 단위로 설명된다. 장난스러운 톤도 제품 증거가 받쳐주기 때문에 허술해 보이지 않는다.
- Raycast: hero visual이 command surface다. 키보드, command, extension, app name이 계속 반복되어 "빠른 조작"이라는 제품 감각을 만든다.
- Clay: 고급스러움은 색감보다 table/workflow의 구체성에서 나온다. enrichment, provider, CRM, sequence, signal이 모두 선택 가능한 작업 단위로 보인다.
- Vercel: 절제의 기준이 강하다. CTA, grid, product taxonomy, customer proof가 명확하고 장식은 구조를 압도하지 않는다.
- Expo: app lifecycle이 선명하다. Build, Submit, Update, Observe처럼 제품 흐름이 단어와 섹션 구조에 박혀 있다.
- Composio: dark UI지만 추상 AI 장식이 아니라 tool execution, auth, sandbox, warning, result로 밀도를 만든다.
- Miro: AI를 prompt box 하나로 보여주고, canvas/template/proof가 그 주변을 받친다. 협업 제품답게 avatar, canvas object, template button이 핵심 언어다.
- Lovable: gradient가 강하지만 input prompt와 template gallery가 바로 따라와서 "아이디어에서 앱"이라는 행동을 보여준다.
- Together AI: 추상적인 cloud/AI visual을 쓰지만 model library, GPU, inference, research, benchmark/proof로 인프라 신뢰를 만든다.

## 부록 B. 참고한 레퍼런스

- [PostHog](https://posthog.com/): homepage, Product OS, Docs
- [Raycast](https://www.raycast.com/): homepage, Store, Developer Docs List
- [Clay](https://www.clay.com/): homepage, Templates
- [Vercel](https://vercel.com/): homepage, Docs, Geist Button
- [Expo](https://expo.dev/): homepage, Docs
- [Composio](https://composio.dev/): homepage, Docs
- [Miro](https://miro.com/ko/): homepage, Templates
- [Lovable](https://lovable.dev/ko): homepage, Docs
- [Together AI](https://www.together.ai/): homepage, Docs
