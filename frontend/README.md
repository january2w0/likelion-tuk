# LIKELION TUK 프론트엔드

Next.js App Router와 Notion으로 동아리 소개, 프로젝트·활동 아카이브, 학습 문서와 회원 위키를 제공합니다. 로그인은 Auth.js와 Google OAuth를 사용합니다.

[로컬 개발 및 환경 변수](../docs/local-development.md) · [아키텍처](../docs/architecture.md) · [API](../docs/endpoint.md)

## 개발과 검사

명령은 이 디렉터리에서 실행합니다. 환경 변수 설정은 로컬 개발 문서를 참고하세요.

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

~~~sh
pnpm lint
pnpm exec tsc --noEmit --incremental false
pnpm check:markdown
pnpm check:hero-motion
pnpm check:performance
pnpm check:data
pnpm build
~~~

## Notion webhook

The site keeps a five-minute cache as a fallback and revalidates Notion-backed pages when `POST /api/notion/webhook` receives a verified event.
For a small deployment this webhook is optional; without it, Notion changes appear after the cache expires.

1. Deploy the site to a public HTTPS URL.
2. In the Notion connection settings, create a webhook subscription for page content and property changes using `https://your-domain/api/notion/webhook`.
3. Read the one-time verification token from the deployment logs and paste it into Notion to verify the subscription.
4. Set the same token as `NOTION_WEBHOOK_VERIFICATION_TOKEN` in the deployment environment and redeploy.

The wiki save endpoint revalidates the edited member page immediately. The webhook invalidates the home, docs, archive, projects, and wiki routes; the next visit rebuilds them from Notion.
