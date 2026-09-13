# 시스템 아키텍처

이 저장소의 실행 애플리케이션은 `frontend`의 Next.js App Router 프로젝트입니다. 회원·문서·세션·활동·프로젝트 콘텐츠는 Notion에 저장하고, 서버에서 Notion SDK로 조회·수정합니다.

## 요청과 데이터 흐름

- 페이지의 Server Component → `src/lib/notion-cache.ts` → `src/lib/notion.ts` → Notion API.
- Google 로그인 → Auth.js → Notion 회원 DB의 활동 여부와 `노션 계정` 이메일 확인.
- 위키 저장 → `PATCH /api/wiki/content` → 본인 확인 → Notion 본문 저장 및 캐시 무효화.
- 세션 개설·신청·수정·삭제 → 각 아카이브 라우트의 Server Action → 권한 확인 → Notion 저장.
- Notion webhook → 서명 검증 → 콘텐츠 캐시 태그와 해당 페이지 경로 무효화.

Notion 조회는 `use cache`와 콘텐츠별 태그를 사용하며, 기본 재검증 간격은 300초입니다. 전체 목록은 SDK의 페이지네이션 헬퍼로 후속 페이지까지 수집합니다. 회원 목록과 상세 조회에는 React `cache`를 사용해 같은 렌더링 요청의 중복 호출을 줄입니다. 로그인 권한 확인은 별도 이메일 조회를 사용합니다. 루트 레이아웃의 로그인 상태는 Suspense 안에서 조회합니다.

세션 생성·수정 폼의 선택지와 입력 검증은 `src/lib/session-fields.ts`에서 공유합니다. 위키의 Tiptap 시각 편집기는 실제 편집 화면에서 동적으로 로드합니다.

## 페이지

| 경로 | 역할 |
| --- | --- |
| `/` | 동아리 소개, 활동, 프로젝트 미리보기, 운영진 |
| `/projects`, `/projects/[id]` | 공개 프로젝트 목록과 상세 |
| `/archive`, `/archive/[id]` | 활동 기록, 세션 상세·신청·편집 |
| `/docs`, `/docs/[slug]` | Notion 기반 학습 문서 |
| `/wiki`, `/wiki/[slug]` | 회원 목록과 개인 위키 |
| `/login` | Google 로그인과 로그아웃 |
| `/design-system` | 디자인 토큰·컴포넌트·모션 예제 |
| `/robots.txt`, `/sitemap.xml` | 검색 로봇 정책과 공개 콘텐츠 URL 목록 |

## 주요 디렉터리

| 위치 | 내용 |
| --- | --- |
| `frontend/src/app` | 페이지, API Route Handler, Server Action |
| `frontend/src/auth.ts` | Auth.js와 Google 인증 설정 |
| `frontend/src/components` | 공통 UI, 홈 섹션, 위키 편집기 |
| `frontend/src/lib` | Notion 연동, 캐시, Markdown·YouTube 유틸리티 |
| `frontend/tokens.css`, `frontend/src/app/globals.css` | 디자인 토큰과 전역 스타일 |
| `frontend/public` | 사이트 이미지와 프로젝트 이미지 업로드 원본 |
| `frontend/scripts` | Markdown·히어로·데이터·성능 회귀 검사와 이미지 업로드 도구 |

[로컬 개발](local-development.md) · [API와 Server Action](endpoint.md) · [기술 스택](techstack.md)
