# 로컬 개발

## 실행 환경

이 저장소에서 확인한 환경은 Node.js 24.15.0과 pnpm 11.1.1입니다. pnpm 버전은 `frontend/package.json`의 `packageManager`에 고정되어 있습니다. 검사 스크립트는 Node의 TypeScript 실행 기능을 사용합니다.

## 시작하기

저장소 루트에서 실행합니다.

~~~powershell
cd frontend
pnpm install --frozen-lockfile
Copy-Item .env.example .env.local
pnpm dev
~~~

`.env.local`이 이미 있으면 복사 단계를 건너뜁니다. 서버 실행 전에 실제 Notion·Google OAuth 설정을 입력합니다. 개발 주소는 [localhost:3000](http://localhost:3000)입니다.

## 환경 변수

| 변수 | 용도 |
| --- | --- |
| `NOTION_API_KEY` | Notion API 인증 |
| `NOTION_DATABASE_ID` | 회원 DB |
| `NOTION_DOCS_DATABASE_ID` | 학습 문서 DB |
| `NOTION_SESSIONS_DATABASE_ID` | 세션 DB |
| `NOTION_ACTIVITIES_DATABASE_ID` | 활동 기록 DB |
| `NOTION_APPLICATIONS_DATABASE_ID` | 세션 신청 DB |
| `NOTION_PROJECTS_DATABASE_ID` | 프로젝트 DB |
| `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Auth.js와 Google OAuth |
| `NOTION_WEBHOOK_VERIFICATION_TOKEN` | 선택 사항. Notion 변경 이벤트 검증 |
| `NEXT_PUBLIC_MEMBER_APPLICATION_FORM_URL` | 선택 사항. 외부 동아리 지원 폼 |
| `NEXT_BUILD_DIR` | 선택 사항. Next.js 빌드 디렉터리 지정, 기본값 `.next` |

각 DB를 Notion 연결에 공유하고 `src/lib/notion.ts`가 읽는 속성 이름·타입과 맞춰야 합니다. DB ID를 입력하면 서버가 data source ID를 조회합니다.

Google OAuth의 로컬 리디렉션 URI는 `http://localhost:3000/api/auth/callback/google`입니다. 로그인에는 Google에서 검증된 이메일, 회원 DB의 동일한 `노션 계정`, 활성화된 `활동여부`가 필요합니다.

## 검사와 프로덕션 실행

`frontend`에서 실행합니다.

~~~sh
pnpm lint
pnpm exec tsc --noEmit --incremental false
pnpm check:markdown
pnpm check:hero-motion
pnpm build
pnpm start
~~~

빌드의 정적 페이지 생성 과정에서도 Notion을 조회하므로 접근 가능한 DB 설정이 필요합니다. 폰트 다운로드와 Notion API에 연결할 수 있는 환경에서 빌드합니다.

[아키텍처](architecture.md) · [Notion webhook 및 이미지 업로드](../frontend/README.md)
