# API와 Server Action

아래 경로는 Next.js 애플리케이션과 같은 origin을 사용합니다. 로컬 기본 주소는 `http://localhost:3000`입니다.

## Route Handler

| 메서드 | 경로 | 역할과 인증 |
| --- | --- | --- |
| GET, POST | `/api/auth/[...nextauth]` | Auth.js가 Google OAuth, 세션, 로그인·로그아웃을 처리 |
| PATCH | `/api/wiki/content` | 로그인한 활동 회원이 본인 위키 본문 저장 |
| POST | `/api/notion/webhook` | Notion 검증 요청·서명된 이벤트 수신, 콘텐츠 캐시 무효화 |

위키 저장 요청 본문은 다음과 같습니다.

~~~json
{ "pageId": "본인의 Notion 페이지 ID", "content": "Markdown 본문" }
~~~

성공 시 `{ "success": true }`를 반환합니다. 요청 필드 오류는 400, 미인증·비활동 회원은 401, 타인 위키 수정은 403, 저장 실패는 500이며 오류 내용은 `error` 필드로 반환합니다.

JSON 문법 오류 또는 객체가 아닌 위키·webhook 요청 본문은 400을 반환합니다.

Notion webhook은 초기 구독 검증 이후 `x-notion-signature` 헤더와 `NOTION_WEBHOOK_VERIFICATION_TOKEN`을 사용합니다. [설정 절차](../frontend/README.md#notion-webhook)를 참고하세요.

## Server Action

세션 기능은 Next.js Server Action으로 호출합니다.

| 파일 | 함수 | 역할 |
| --- | --- | --- |
| `src/app/(main)/archive/actions.ts` | `createSessionDraft` | 활동 회원의 세션 초안 생성 |
| `src/app/(main)/archive/[id]/actions.ts` | `applyToSession` | 공개·모집 중인 세션 신청, 중복·정원 확인 |
| 같은 파일 | `updateSessionContent` | 권한 확인 후 본문·일정·공개 상태 수정 |
| 같은 파일 | `deleteSession` | 권한 확인 후 Notion 세션 페이지 보관 처리 |

프로젝트·문서·활동·회원 목록은 Server Component에서 Notion 조회 함수를 호출합니다. 파일 경로는 `frontend` 기준입니다.

세션 신청은 중복·정원을 조회한 뒤 Notion에 저장합니다. Notion 조회와 생성 사이에 트랜잭션이나 고유 제약이 없으므로 동시 신청의 중복·정원 초과를 원자적으로 방지하지는 못합니다.
