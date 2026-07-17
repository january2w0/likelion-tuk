# Memory Index

- [project_wiki_feature.md](project_wiki_feature.md) — 멋사 TUK 14기 위키 기능 (Notion DB + Next.js), Notion SDK v5 주의사항, 구현 파일 목록

## shadcn Button 교정 (2026-07-06)

- 공식 문서 기준으로 Button 외형은 사용처 `className`이 아니라 `buttonVariants`의 `variant`/`size`에 정적 클래스 문자열로 관리한다.
- Base UI 링크 버튼은 `<Button render={<a />}>`가 아니라 plain `Link`/`a`에 `buttonVariants(...)`를 붙인다.
- 기본 Button 크기 `36 / 32 / 40`은 유지하고, 색/테두리/hover만 각 variant 성격에 맞게 조정한다.
- 디자인 시스템의 엘리베이션 시스템(`elevation-1` 클래스)에는 이미 다크/라이트 모드 통합형 광학 테두리 역할을 하는  **`inset shadow`** (`inset 0 0 0 1px ...`)가 내장되어 있습니다. 그러나 마크업 단에서 `border border-border` 클래스를 함께 적용하고 있어, 실질적으로 두께 1px의 테두리가 2번 겹쳐 렌더링되면서 이중 테두리가 발생했습니다.
