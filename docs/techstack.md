# 기술 스택

현재 구현과 의존성은 `frontend/package.json` 및 `frontend/pnpm-lock.yaml`을 기준으로 합니다.

| 영역 | 사용 기술 |
| --- | --- |
| 애플리케이션 | Next.js 16.2.6 App Router, React 19.2.4, TypeScript |
| 서버 기능 | Server Component, Server Action, Route Handler, Cache Components |
| 콘텐츠 저장·연동 | Notion SDK 5, Notion 데이터베이스·페이지 Markdown API |
| 인증 | Auth.js / next-auth 5 beta, Google OAuth |
| UI | Tailwind CSS 4, shadcn/ui 소스 컴포넌트, Base UI, Lucide |
| 상태 관리 | React 상태·컨텍스트와 Server Action |
| 편집·코드 표시 | Tiptap 3, prism-react-renderer, PrismJS |
| 모션·스크롤 | Framer Motion, Three.js, Lenis, Embla Carousel |
| 폰트 | next/font의 Geist·Geist Mono·Bricolage Grotesque, Fontsource Pretendard |
| 분석 | Vercel Analytics |
| 개발·검사 | pnpm 11.1.1, ESLint 9, TypeScript 검사, Node 회귀 검사 스크립트 |

디자인 기준은 `frontend/tokens.css`와 `/design-system`에서 확인합니다.

[아키텍처](architecture.md) · [로컬 개발](local-development.md) · [API와 Server Action](endpoint.md)
