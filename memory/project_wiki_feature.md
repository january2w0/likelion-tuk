---
name: project-wiki-feature
description: 멋사 TUK 14기 위키 기능 구현 내용 (Notion DB + Next.js)
metadata:
  type: project
---

Notion DB와 연동된 회원 위키 기능을 구현함.

**Why:** 멋사 TUK 14기 회원 정보를 나무위키 스타일로 보여주고, 인증된 회원만 편집 가능하게 하기 위해

**How to apply:** 위키 관련 작업 시 아래 파일 구조 참고

## Notion 연동 정보
- Notion 부모 페이지: 멋쟁이사자처럼 14기 한국공대 (ID: `328d5932-5fff-80a4-9785-e6af2003d444`)
- 위키 DB URL: https://www.notion.so/e4aaa9ce1074432181b00cc81c003daf
- Data Source ID (쿼리용): `189ea153-5e48-4889-92df-310753be25d9`
- 회원 수: 29명, 임원: 황건하, 유연우, 선호윤, 송정훈, 송현수, 김성준

## Notion SDK 버전 주의사항
- `@notionhq/client` **v5** 사용 (v2.x와 API 다름!)
- `databases.query()` → `dataSources.query({ data_source_id: ... })`
- `blocks.children` → `pages.retrieveMarkdown()` / `pages.updateMarkdown()`

## 구현 파일 목록
- `frontend/src/lib/notion.ts` — Notion v5 API 클라이언트 및 데이터 fetch 함수
- `frontend/src/store/auth-store.ts` — Zustand 기반 학번 인증 상태 관리
- `frontend/src/app/api/wiki/auth/route.ts` — 학번 인증 API
- `frontend/src/app/api/wiki/content/route.ts` — 위키 내용 업데이트 API
- `frontend/src/app/(main)/wiki/page.tsx` — 회원 목록 (기수별)
- `frontend/src/app/(main)/wiki/[slug]/page.tsx` — 개인 위키 페이지 (나무위키 스타일)
- `frontend/src/components/wiki/auth-dialog.tsx` — 학번 로그인 다이얼로그
- `frontend/src/components/wiki/wiki-editor.tsx` — 마크다운 편집기 (인증 회원 전용)
- `frontend/.env.local` — `NOTION_API_KEY`, `NOTION_DATABASE_ID` 환경변수

## 환경변수 설정 필요
`frontend/.env.local`에 Notion Integration Token 입력 필요:
https://www.notion.so/my-integrations 에서 발급 → DB 공유 설정
