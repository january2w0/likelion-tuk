---
version: signal-ice-mesh
name: LIKELION-TUK-Mesh-Gradient
description: |
  LIKELION TUK 웹사이트에서 메쉬 그라디언트를 어디까지 허용할지 정의한 보조 스펙입니다. 메쉬는 브랜드의 대표 미디어 표면이며, 일반 카드/배경/상태 표시의 기본값이 아닙니다.

colors:
  mode-default: "dark"
  mesh-base: "#f2fcff"
  mesh-base-dark: "#041119"
  signal-ice: "#c9f5fa"
  signal-ice-dark: "#83d4dd"
  action-sky: "#0096e5"
  action-sky-dark: "#00b4f7"
  process-cyan: "#3dc6d4"
  process-cyan-dark: "#00b3c2"
  deep-sky: "#00538a"
  deep-sky-dark: "#0085bc"
  command-navy: "#002c42"
  command-navy-dark: "#003e5a"

components:
  premium-mesh:
    className: ".bg-premium-mesh"
    role: "대표 CTA, 프로젝트 썸네일 fallback, 활동 이미지 fallback"
    allowedSurfaces:
      - "Hero media"
      - "Featured CTA media"
      - "Project artifact fallback"
      - "Archive image fallback"
    forbiddenSurfaces:
      - "Base card background"
      - "Token badge"
      - "Table row status"
      - "Section header decoration"
      - "Small icon fill"
  gradient-text:
    className: ".gradient-text"
    role: "브랜드 키워드 전용 텍스트 강조"
    rule: "한 viewport 안에서 한 단어 수준으로 제한한다."
---

## Overview

메쉬 그라디언트는 LIKELION TUK 디자인 시스템의 가장 강한 시각 장치다. 그래서 더 자주 쓰면 브랜드가 강해지는 것이 아니라, 오히려 generic AI dashboard처럼 보인다. 이 스펙의 목적은 색을 보존하는 것이 아니라 사용량을 제한하는 것이다.

현재 `.bg-premium-mesh`는 light에서는 밝은 ice base, dark에서는 `#041119` midnight base 위에 Signal Ice, Action Sky, Process Cyan, Deep Sky, Command Navy 레이어만 쌓는다. 다른 인접 색상 계열을 섞지 않는다. 한 페이지 안에서 한 번만 등장하면 강한 signature가 되지만, 카드마다 반복되면 placeholder처럼 보인다.

## CSS Source

```css
.bg-premium-mesh {
  background-color: #f2fcff;
  background-size: 100% 100%;
  background-image:
    radial-gradient(circle at 18% 16%, oklch(0.94 0.045 205 / 0.86) 0%, oklch(0.94 0.045 205 / 0) 56%),
    radial-gradient(circle at 56% 22%, oklch(0.63 0.18 235 / 0.30) 0%, oklch(0.63 0.18 235 / 0) 54%),
    radial-gradient(circle at 88% 36%, oklch(0.76 0.115 205 / 0.44) 0%, oklch(0.76 0.115 205 / 0) 58%),
    radial-gradient(circle at 76% 82%, oklch(0.42 0.13 238 / 0.22) 0%, oklch(0.42 0.13 238 / 0) 66%),
    radial-gradient(circle at 24% 78%, oklch(0.27 0.07 230 / 0.14) 0%, oklch(0.27 0.07 230 / 0) 62%);
}

.dark .bg-premium-mesh {
  background-color: #041119;
  background-image:
    radial-gradient(circle at 18% 16%, oklch(0.82 0.08 205 / 0.20) 0%, oklch(0.82 0.08 205 / 0) 56%),
    radial-gradient(circle at 56% 22%, oklch(0.72 0.16 232 / 0.30) 0%, oklch(0.72 0.16 232 / 0) 54%),
    radial-gradient(circle at 88% 36%, oklch(0.70 0.12 205 / 0.22) 0%, oklch(0.70 0.12 205 / 0) 58%),
    radial-gradient(circle at 76% 82%, oklch(0.58 0.13 235 / 0.20) 0%, oklch(0.58 0.13 235 / 0) 66%),
    radial-gradient(circle at 24% 78%, oklch(0.34 0.08 232 / 0.42) 0%, oklch(0.34 0.08 232 / 0) 62%);
}

.gradient-text {
  background-color: oklch(0.63 0.18 235);
  background-image: linear-gradient(100deg, oklch(0.42 0.13 238) 0%, oklch(0.63 0.18 235) 48%, oklch(0.76 0.115 205) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  display: inline-block;
}
```

## Usage Rules

### Do

- Use mesh as a large media surface, not as chrome.
- Pair mesh with real content metadata so it does not read as a blank placeholder.
- Prefer actual screenshots/photos over mesh whenever a project or activity artifact exists.
- Keep mesh behind dark overlays only when text must sit on top.

### Don't

- Do not use mesh in every project card.
- Do not use mesh as a generic empty state illustration.
- Do not crop mesh into small icon/badge scale.
- Do not combine mesh, glow, gradient text, and heavy font weight in the same component.

## Replacement Priority

1. Real project screenshot or product UI artifact.
2. Real archive photo with stable crop.
3. Structured artifact mock, such as a dashboard/app preview built from UI primitives.
4. `.bg-premium-mesh` fallback only when no artifact exists.
