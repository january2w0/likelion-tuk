# Design QA — 프로젝트 상세 이미지 갤러리

## Comparison target

- Source visual truth: 사용자 Browser Comment 2에 첨부된 갤러리 레퍼런스 이미지(1560 × 1174 px).
- Intended implementation: `frontend/src/app/(main)/projects/[id]/project-gallery.tsx` at `/projects/3b6f6a73-e1d2-816b-b7ec-ffd6657e8995`.
- Intended viewport: 1441 × 731 CSS px, desktop, dark theme.
- State: 첫 번째 이미지 선택, 메인 이미지 hover 상태.

## Full-view comparison evidence

- Source evidence is available in the browser annotation: one dominant image stage, left/right controls over the stage, and a horizontal thumbnail strip below.
- The implementation renders successfully on port 3304, but a browser screenshot could not be produced because the in-app Browser connection was unavailable.

## Focused-region comparison evidence

- Source region: main image stage, previous/next controls, bottom thumbnail rail.
- Implementation region: not captured; visual comparison is blocked.

## Findings

- [P0] Browser-rendered evidence unavailable.
  - Location: project detail gallery.
  - Evidence: source image is available, but there is no implementation screenshot from the same viewport and hover state.
  - Impact: spacing, crop, hover visibility, and thumbnail proportions cannot be visually certified.
  - Fix: reconnect the in-app Browser, capture the default and hover states at 1441 × 731, then compare them with the source image.
- Fonts and typography: no new display or body typography was introduced.
- Spacing and layout rhythm: implemented as a 16:9 main stage with a compact horizontal thumbnail rail; not visually verified.
- Colors and visual tokens: existing background, card, border, primary, foreground, and ring tokens are used; not visually verified.
- Image quality and asset fidelity: existing project images continue through `next/image` with `object-fit: contain` on the main stage and `cover` on thumbnails; not visually verified.
- Copy and content: the visible `프로젝트 화면` section heading and total-count label were removed.

## Comparison history

1. Replaced the separate hero and horizontal full-size image list with one interactive main stage and thumbnail rail.
2. Added hover/focus-only previous and next controls and the same expanding-bar position indicator used by the archive activity viewer.
3. Added keyboard arrow navigation, touch-visible controls, and reduced-motion handling.
4. Post-fix visual evidence could not be captured because browser rendering is blocked.

## Verification

- `git diff --check`: passed for the three edited project-detail files.
- Scoped ESLint: passed for `page.tsx` and `project-gallery.tsx`.
- Local Next.js route on port 3304: HTTP 200; gallery, previous/next controls, position indicator, and thumbnail list are present in the rendered markup; no build/runtime error marker was found.
- In-app Browser capture: blocked because the in-app Browser surface was unavailable.
- Primary interactions and console errors: not browser-tested.

final result: blocked
