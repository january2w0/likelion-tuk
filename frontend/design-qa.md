# Design QA — Projects gallery organic depth

> 아래 수치·이미지·통과 판정은 당시 갤러리 구현의 비교 기록입니다. 현재 `projects-client.tsx`는 기수 탭 대신 연도 ToggleGroup을 사용하고, 카드 너비와 화면 위치로 시차를 계산하며, Lenis 콜백에서 카드와 레일의 위치를 갱신합니다. 과거의 고정 depth 값·root scroll timeline 설명과 측정치를 현재 구현의 보증으로 사용하지 않습니다.

## Comparison target

- Source visual truth: `C:\likelion-tuk\frontend\output\project-gallery-depth\reference-unseen-1088x731.png` (live reference capture, 1088 × 731 px), the user-provided composition screenshot `C:\Users\SAMSUNG\AppData\Local\Temp\codex-clipboard-19171fe5-990e-4d9e-9a0b-61db904a22f5.png`, and the existing operating-team tabs captured at `C:\likelion-tuk\frontend\output\project-gallery-depth\project-gallery-year-tabs-source-1280x720.png` (1280 × 720 px).
- Rendered implementation: `C:\likelion-tuk\frontend\output\project-gallery-depth\projects-gallery-native-scroll-rail-top-1280x720.png`, with the page-end state at `C:\likelion-tuk\frontend\output\project-gallery-depth\projects-gallery-native-scroll-rail-bottom-1280x720.png`.
- CSS viewport: 1088 × 731, device pixel ratio 2. The browser screenshot API returned CSS-pixel-normalized PNGs; the implementation capture excludes the native 6 px scrollbar and 4 px browser inset. No scaling was applied.
- State: source `CONCEPT IDEATION` composition; implementation `/projects`, `전체` selected, page top.

The reference is used for composition and motion principles only. LIKELION TUK typography, colors, navigation, badges, and card information remain the visual system of record.

## Full-view comparison evidence

The source and final implementation were opened together in one comparison input. The implementation now uses irregular widths, media ratios, and vertical origins instead of three equal tracks. At the 1088 px viewport, the first three cards measure 206, 261, and 206 px wide; their y positions are 166, 235, and 149 px, and their media heights are 124, 196, and 165 px. The first and second visual groups now continue with a measured 54 px gap, preventing the gallery from reading as separate cohort sections while the right rail remains a stable axis.

## Focused-region evidence

The operating-team source and final rail implementation were opened together at 1280 × 720. The cohort control matches the source selector with one continuous top/bottom rule, vertical dividers, compact labels, a solid selected tab, and a trailing rule after the last tab. The rail has no fixed positioning or separate background. The former member/detail row is absent from every project card. Browser inspection reports 0 px horizontal overflow.

## Motion and interaction evidence

- Twelve cards use distinct vertical depths from 32 to 188 and small signed horizontal drift values.
- At 650 px scroll, the first three y offsets are approximately -25.6, -100.8, and -46.4 px, producing clearly differentiated movement rates. Their x offsets remain within ±3.2 px to add natural drift without collisions.
- The right rail remains in document flow, starts at a measured 365.29 px center in the 731 px viewport, and uses a native root scroll timeline with 0.95 compensation. Between 0 and 789 px scroll, its center moved from 365.29 to 325.60 px: a measured visual movement rate of 0.05.
- At the full-list page end, the rail and footer retain a 126.15 px gap. The shortest `10기` state uses the natural 229 px scroll range and retains a 39.36 px gap with 0 px horizontal overflow.
- Visual card rectangles were checked at scroll positions 0, 650, 1300, and 2100 px; every sample reported 0 overlaps.
- Selecting `11기` returned exactly five projects and preserved 0 px horizontal overflow; `전체` restored all twelve.
- `prefers-reduced-motion` disables transforms.

## Findings

- No actionable P0/P1/P2 findings remain.
- Fonts and typography: existing display, UI, and body roles are unchanged; narrow cards wrap without truncation.
- Spacing and layout rhythm: varying 3/4/5-column spans, media ratios, and non-sequential vertical offsets replace the previous equal-column cadence; the shared row gap is limited to 1–1.75rem so continuity comes from individual offsets rather than section-like whitespace.
- Colors and visual tokens: the year-tab structure is adapted with existing foreground, background, border, and focus tokens.
- Image quality and asset fidelity: existing project imagery continues through `next/image`; projects without imagery keep the established typographic fallback. Every media frame now has a width/height ratio of at least 1:1.
- Copy and content: member names and the redundant `상세 보기` row are removed; project titles, descriptions, and technology stacks remain.
- Accessibility: filters retain tab semantics and selected state, project links retain focus treatment, and reduced motion is respected.

## Comparison history

1. Earlier state: cohort sections, statistics, and a cohort-scoped sticky rail fragmented the gallery.
   - Fix: merged projects into one gallery, removed statistics and cohort headings, and made the rail gallery-level sticky.
2. Earlier state: three equal columns and equal media ratios made the layout mechanical; the filter incorrectly borrowed the organization-node card style.
   - Fix: introduced irregular column spans, aspect ratios, and vertical origins; replaced the filter with the exact operating-team year-tab grammar.
3. Earlier state: each card ended with member names and a redundant detail label, and motion varied only modestly.
   - Fix: removed the entire bottom row and expanded differentiated depth to 32–188 px with bounded horizontal drift.
4. Post-fix evidence: the final capture shows non-uniform widths and heights, the correct linear year tabs, no bottom metadata row, and collision-free differentiated movement through four sampled scroll positions.
5. Follow-up annotation: the third card's 166 px width and 3:4 media ratio made it excessively tall and narrow.
   - Fix: expanded the desktop gallery to 13 tracks, widened the third card to four tracks (206 px at the tested viewport), and changed its media ratio to 5:4. Four sampled scroll positions still report zero collisions.
6. Follow-up annotation: the large shared row gap made each visual group resemble a new cohort section.
   - Fix: reduced the shared desktop row gap to 1–1.75rem, lowered the largest per-card offsets, and kept only a local 2rem safety offset on card 11. The measured first-to-second group gap is now 54 px, and scroll positions 0, 650, 1300, and 1655 report zero collisions.
7. Follow-up annotation: the `RoomieFind` fallback and the twelfth media frame fell below the requested 1:1 ratio floor.
   - Fix: set both frames to 1:1. Browser measurement across all twelve cards now reports a minimum ratio of 1; the two corrected frames measure 152 × 152 px and 206 × 206 px.
8. Follow-up annotation: the cohort rule stopped at the final tab and the rail sat near the top of the page.
   - Intermediate fix: extended the tab container to the viewport edge and centered a fixed rail. This preserved the requested tab rule but detached the rail from the gallery's scroll flow.
9. Follow-up annotation: the fixed rail felt unnaturally separated and overlapped the footer at deep scroll positions.
   - Fix: removed fixed positioning and boundary-forcing behavior. The rail now starts at viewport center and stays in document flow while 0.95 scroll compensation limits visible movement to 5%; the full and shortest filter states both remain footer-safe with 0 px horizontal overflow.
10. Follow-up annotation: updating the rail's large compensation transform from a JavaScript scroll listener made it follow native scrolling one frame late.
    - Fix: moved the rail interpolation to the browser's root scroll timeline. JavaScript now calculates only the start and natural travel range on initialization, resize, or filter change; the full and shortest filter states remain footer-safe.

## Verification

- `pnpm lint`: passed.
- `pnpm build`: passed.
- Browser console warnings/errors: none.
- Filter interaction: passed.
- Horizontal overflow: 0 px.
- Centered slow rail, trailing rule, and footer separation: passed.
- Card clipping: 0 elements.
- Card collisions across sampled scroll positions: 0.

final result: passed
