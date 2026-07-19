# Design QA — Tracks layout

- Source visual truth: Browser Comment 1 → user-attached additional visual context (conversation attachment; no filesystem path was provided).
- Implementation screenshot: `C:\likelion-tuk\frontend\output\browser\tracks-layout-desktop.png`
- Viewport: 1280 × 1000 desktop; 390 × 844 responsive check.
- State: home page, `#tracks`, default interaction state.
- Primary interactions tested: all three curriculum links remain visible and within their card bounds.
- Console errors checked: none.

## Full-view comparison evidence

The reference uses an asymmetric two-column composition: one full-height card on the left and two equal stacked cards on the right. The implementation now matches that hierarchy and approximately equal column split while retaining the existing LIKELION card colors, typography, borders, content, glyph treatment, spacing tokens, and link treatment.

At 1280 px, the measured card frames are 586.6 × 870.4 px for the left card and 586.6 × 423.2 px for each right card, separated by the existing 24 px gap. All text, skill lists, and curriculum links remain inside their card frames.

At 390 px, the layout returns to a single column of three 352 × 448 px cards with no horizontal overflow (`body.scrollWidth` 384 px).

## Focused region comparison evidence

A separate focused crop was not required because the request only changes the macro layout and the 1280 × 1000 capture keeps card metadata, headings, descriptions, skill lists, links, borders, and decorative glyphs legible. These inner surfaces were intentionally preserved.

## Findings

- No actionable P0/P1/P2 mismatches remain for the requested layout change.
- Fonts and typography: existing families, weights, sizes, wrapping, and hierarchy are unchanged.
- Spacing and layout rhythm: the grid now follows the requested large-left/stacked-right composition; existing padding and gap tokens are unchanged.
- Colors and visual tokens: existing dark surfaces, borders, muted text, and accent colors are unchanged.
- Image quality and asset fidelity: this section contains no raster imagery; existing text glyph decoration is unchanged from the product design.
- Copy and content: all track copy and curriculum destinations are unchanged.

## Comparison history

1. Earlier finding [P1]: three equal-width cards did not match the reference hierarchy.
   - Fix: changed the tracks grid to two equal columns and two rows; the first card spans both rows and the second and third cards occupy the right-hand rows.
   - Post-fix evidence: `C:\likelion-tuk\frontend\output\browser\tracks-layout-desktop.png`; measured desktop card frames confirm the intended 1 + 2 composition.
2. Responsive verification: the desktop row assignments could have leaked into the mobile layout.
   - Fix: explicitly reset card row placement, grid height, and row tracks below 48 rem.
   - Post-fix evidence: 390 × 844 browser check shows three sequential single-column cards and no horizontal overflow.

## Implementation checklist

- [x] Large left card spans both rows.
- [x] Two right cards stack evenly.
- [x] Existing visual design and content remain unchanged.
- [x] Curriculum links remain visible.
- [x] Mobile returns to one column without horizontal overflow.
- [x] Browser console has no errors.

## Follow-up polish

- No P3 follow-up is necessary for the requested scope.

final result: passed
