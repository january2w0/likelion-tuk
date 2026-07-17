# 🦁 멋쟁이사자처럼 한국공학대학교 페이지 상세 명세

이 문서는 멋쟁이사자처럼 한국공학대학교 웹사이트의 각 페이지 구성 요소와 기능적 요구사항을 상세히 기술합니다.

---

## 🏗️ 공용 레이아웃 (Layout)

### 1. 상단 내비게이션 바 (GNB)

- **좌측 영역**: 서비스 로고 및 'LIKELION TUK' 브랜드 네이밍 (홈 이동 링크)
- **우측 영역**: 주요 메뉴 구성
  - **프로젝트**: 기수별 결과물 아카이브
  - **아카이브**: 세션 및 활동 기록
  - **문서**: 트랙별 학습 가이드 및 내부 위키
- **인터랙션**: 스크롤 시 배경 투명도 변화 및 블러(Backdrop-filter) 효과 적용

### 2. 하단 푸터 (Footer)

- **좌측 영역**:
  - '멋쟁이사자처럼 한국공학대학교' 공식 명칭 및 슬로건
  - 저작권 정보 (Copyright © LIKELION TUK. All rights reserved.)
- **우측 영역**: 소셜 미디어 및 외부 채널 버튼
  - 카카오톡 채널 바로가기
  - 인스타그램 공식 계정
- **디자인**: 다크 모드 기반의 차분한 톤, 상단 경계선에 은은한 그라디언트 적용

---

## 🏠 메인 페이지 (Main Home)

| 섹션                      | 설명                                   | 주요 포함 내용                                          |
| :------------------------ | :------------------------------------- | :------------------------------------------------------ |
| **Hero Section**    | 방문자에게 첫인상을 주는 강렬한 인트로 | 브랜드 슬로건, 애니메이션 로고, 지원하기(CTA) 버튼      |
| **About Us**        | 단체 및 비전 소개                      | 멋쟁이사자처럼의 정체성 및 한국공학대학교 지부의 지향점 |
| **Roadmap**         | 연간 주요 활동 일정                    | 신입 모집, 해커톤, 아이디어톤, 데모데이 등 타임라인     |
| **Project Preview** | 대표 프로젝트 요약                     | 최근 기수의 우수 프로젝트 카드 3~4개 노출               |
| **Track Info**      | 학습 트랙별 설명                       | 기획/디자인, 프론트엔드, 백엔드 트랙별 핵심 역량 소개   |
| **Core Team**       | 운영진 소개                            | 기수별 운영진 프로필 사진, 직책, 한마디                 |

---

## 🚀 프로젝트 페이지 (Projects)

- **목적**: 역대 멋쟁이사자처럼 한국공학대학교에서 진행된 프로젝트 성과 공유
- **주요 기능**:
  - **기수 필터링**: 10기, 11기, 12기 등 기수별 프로젝트 정렬
  - **프로젝트 카드**: 썸네일 이미지, 프로젝트명, 한 줄 설명, 사용 기술 스택 태그
  - **상세 팝업/페이지**: 클릭 시 프로젝트 상세 설명, 제작 인원, GitHub/서비스 링크 제공
- **UI/UX**: Masonry 레이아웃 또는 Grid 시스템을 활용한 카드 배열

---

## 📂 아카이브 페이지 (Archive)

- **목적**: 세션 자료 및 소중한 활동 기록 보관
- **주요 구성**:
  - **Session Cards**: 연도/학기/트랙별 세션 주제, 발표 자료(PDF), 세션 가이드 링크
  - **Activity Logs**: MT, LT, 네트워킹 데이 등 비기술적 활동의 사진 및 기록 (시간대별 타임라인 형식)

---

## 📖 문서 페이지 (Documentation)

- **디자인 컨셉**: OpenAI Docs, Stripe Docs와 같은 정갈하고 가독성 높은 인터페이스
- **구조**:
  - **좌측 사이드바**: 트리 구조의 문서 내비게이션 (프론트엔드, 백엔드, 기획/디자인 가이드)
  - **중앙 콘텐츠**: Markdown 기반의 기술 문서, 코드 하이라이팅, 경고/팁 알림창(Admonitions)
  - **우측 목차(TOC)**: 현재 페이지의 헤더(H1, H2, H3) 기반 퀵 네비게이션
- **목적**: 부원들이 상시 참고할 수 있는 기술 스택 가이드 및 운영 매뉴얼 제공

---

## 🎨 디자인 시스템 가이드 (공통)

- **테마 (Theme)**: 깊이감 있는 다크 테마 (Deep Dark Theme) 기반
- **컬러 팔레트 (Color Palette)**:
  - **Primary (Mandarin Orange)**: `oklch(0.75 0.20 55)` 감귤색
  - **Secondary (Deep Sky Blue)**: `oklch(0.68 0.18 225)` 깊은 하늘색
  - **Gradient**: oklab 색공간 보간을 사용한 자연스러운 감귤-하늘색 리니어 그라디언트
- **디자인 스타일 (Aesthetics)**:
  - **Glassmorphism**: 반투명 배경과 블러 효과를 활용한 레이어드 UI (`glass`, `glass-strong`)
  - **Visual Depth**: 부드러운 글로우(Glow) 효과를 사용하여 입체감 강조 (`glow-orange`, `glow-aqua`)
- **Typography**: 한글 프리텐다드(Pretendard) 및 영문 가이스트(Geist) 폰트의 듀얼 스택 활용
- **컴포넌트 (Components)**: shadcn/ui 기반으로 디자인 토큰과 유틸리티 클래스를 조합하여 일관된 스타일링 적용
- **디자인 시스템 페이지 (`/design-system`)**: 전체 디자인 토큰, 타이포그래피, 유틸리티 클래스 및 복합 패턴을 실시간으로 확인하고 테스트할 수 있는 카탈로그 페이지 제공

---

## 🔗 레퍼런스 (References)

타 지부 및 IT 단체 등의 웹사이트 레퍼런스 목록입니다.

- [yonsei.likelion](http://yonsei.likelion.org/)
- [cau-likelion](https://cau-likelion.org/)
- [forif](https://forif.org/)
- [cecom](https://cecom.dev/)
- [kucc](https://kucc.co.kr/)
- [mash-up](https://mash-up.kr/)
- [depromeet](https://www.depromeet.com/)
- [dnd](https://dnd.ac/)
- [prography](https://prography.org/)
- [bside](https://bside.best/)
- [umc](https://umc.makeus.in/)
- [likelion](https://likelion.university/)
- [tukcbu](https://www.tukcbu.com/)
- [nexters](https://nexters.co.kr/)
- [antigravity](https://antigravity.google/)
- [cotato](https://www.cotato.kr/)
- [sopt](https://www.sopt.org/)
- [f-lab](https://f-lab.kr/)
- [heropy](https://www.heropy.dev/p/B74sNE)
- [posthog](https://posthog.com/)

- [raycast](https://www.raycast.com/)
- [clay](https://www.clay.com/)
- [vercel](https://vercel.com/)
- [expo](https://expo.dev/)
- [composio](https://composio.dev/)
- [miro](https://miro.com/ko/)
- [lovable](https://lovable.dev/ko)
- [together.ai](https://www.together.ai/)