---
version: latest-mesh-gradient
name: LIKELION-TUK-Mesh-Gradient-Colors-Specification
description: |
  LIKELION TUK 프로젝트의 메쉬 그라디언트(Mesh Gradient) 기술 명세서입니다. 
  globals.css에 실제로 가동 중인 최종 5색 스펙 및 레거시 5색 파스텔 컬러 데이터와 실구현 CSS 코드를 보존하기 위해 작성되었습니다.

legacy-colors:
  primary-mint:
    hex: "#34d399"
    rgb: "rgb(52, 211, 153)"
    oklch: "oklch(0.78 0.14 165)"
    role: "차트 1 배경, 레거시 메쉬 1지점"
  secondary-lavender:
    hex: "#c084fc"
    rgb: "rgb(192, 132, 252)"
    oklch: "oklch(0.75 0.15 320)"
    role: "글로우 효과, 차트 3 배경, 레거시 메쉬 3지점"
  accent-sky:
    hex: "#38bdf8"
    rgb: "rgb(56, 189, 248)"
    oklch: "oklch(0.75 0.15 220)"
    role: "차트 2 배경, 레거시 메쉬 2지점"
  accent-pink:
    hex: "#f472b6"
    rgb: "rgb(244, 114, 182)"
    oklch: "oklch(0.72 0.16 350)"
    role: "차트 4 배경, 레거시 메쉬 4지점"
  accent-yellow:
    hex: "#fbbf24"
    rgb: "rgb(251, 191, 36)"
    oklch: "oklch(0.82 0.12 140)"
    role: "차트 5 배경, 레거시 메쉬 5지점"

latest-colors:
  crystal-ice:
    hex: "#67e8f9"
    rgb: "rgba(165, 243, 252, 0.65) / rgba(103, 232, 249, 0.95)"
    oklch: "oklch(0.88 0.07 205)"
    role: "크리스탈 아이스 블루, 차트 1 배경, 메쉬 1지점 (좌상단)"
  bright-sky:
    hex: "#0ea5e9"
    rgb: "rgba(56, 189, 248, 0.55) / rgba(56, 189, 248, 0.90)"
    oklch: "oklch(0.78 0.16 220)"
    role: "맑은 스카이 블루, 차트 2 배경, 메쉬 2지점 (중상단)"
  luminous-teal:
    hex: "#14b8a6"
    rgb: "rgba(45, 212, 191, 0.58) / rgba(20, 184, 166, 0.92)"
    oklch: "oklch(0.78 0.16 170)"
    role: "루미너스 아쿠아 민트, 차트 3 배경, 메쉬 3지점 (우상단)"
  electric-blue:
    hex: "#0084ff"
    rgb: "rgba(0, 132, 255, 0.93) / rgba(0, 132, 255, 0.98)"
    oklch: "oklch(0.56 0.32 250)"
    role: "일렉트릭 코발트 블루, 차트 4 배경, 메쉬 5지점 (좌하단)"
  deep-sapphire:
    hex: "#0066cc"
    rgb: "rgba(0, 102, 204, 0.96) / rgba(0, 102, 204, 0.98)"
    oklch: "oklch(0.48 0.31 245)"
    role: "딥 사파이어 블루, 차트 5 배경, 메쉬 4지점 및 완충지대 (우하단/중하단)"

rounded:
  card: "24px"
  button: "12px"
  badge: "9999px"

spacing:
  gutter: "24px"
  section: "64px"
  card-padding: "32px"
---

## 1. 개요 (Overview)

본 문서는 LIKELION TUK 프로젝트의 메쉬 그라디언트(Mesh Gradient) 색상 사양서입니다. 
초기 개발 버전인 **Legacy 5색 파스텔 스펙**과 이를 개선하여 고정 튜닝한 **Latest 5색 고채도 블루 스펙**의 색상 명세 데이터를 영구 보존하며, 실구현 CSS 코드는 최신 사양만을 기록합니다.

---

## 2. 컬러 명세 및 매핑 (Colors Specification)

### A. 레거시 5색 파스텔 컬러 데이터 (Legacy 5-Color Pastel)
| 식별자 (Token) | 대표 명칭 (Name) | HEX 코드 | RGB 표현 | OKLCH 정의 | 시스템 용도 (System Role) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `legacy-colors.primary-mint` | 에메랄드 민트 | `#34d399` | `rgb(52, 211, 153)` | `oklch(0.78 0.14 165)` | Primary 포인트 색상, 레거시 메쉬 1레이어 |
| `legacy-colors.secondary-lavender` | 라벤더 바이올렛 | `#c084fc` | `rgb(192, 132, 252)` | `oklch(0.75 0.15 320)` | Secondary 포인트 색상, 레거시 메쉬 3레이어 |
| `legacy-colors.accent-sky` | 스카이 블루 | `#38bdf8` | `rgb(56, 189, 248)` | `oklch(0.75 0.15 220)` | 차트 2, 레거시 메쉬 2레이어, 중간 보간 |
| `legacy-colors.accent-pink` | 소프트 핑크 | `#f472b6` | `rgb(244, 114, 182)` | `oklch(0.72 0.16 350)` | 차트 4, 디자인 트랙 마감, 레거시 메쉬 4레이어 |
| `legacy-colors.accent-yellow` | 피치 옐로우 | `#fbbf24` | `rgb(251, 191, 36)` | `oklch(0.82 0.12 140)` | 차트 5, 레거시 메쉬 5레이어, 에지 반사광 |

### B. 최신 5색 고채도 블루 컬러 데이터 (Latest 5-Color Rich Blue)
| 식별자 (Token) | 대표 명칭 (Name) | HEX 코드 (보더) | RGB 표현 (메쉬/텍스트) | OKLCH 정의 (고채도 변수) | 시스템 용도 (System Role) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `colors.crystal-ice` | 크리스탈 아이스 블루 | `#67e8f9` | `rgba(165, 243, 252)` / `rgba(103, 232, 249)` | `oklch(0.88 0.07 205)` | 메쉬 1레이어 (좌상단 20% 20% 배치) |
| `colors.bright-sky` | 브라이트 스카이 블루 | `#0ea5e9` | `rgba(56, 189, 248)` | `oklch(0.78 0.16 220)` | 메쉬 2레이어 (중상단 60% 25% 배치) |
| `colors.luminous-teal` | 루미너스 아쿠아 민트 | `#14b8a6` | `rgba(45, 212, 191)` / `rgba(20, 184, 166)` | `oklch(0.78 0.16 170)` | 메쉬 3레이어 (우상단 85% 35% 배치) |
| `colors.electric-blue` | 일렉트릭 코발트 블루 | `#0084ff` | `rgba(0, 132, 255)` | `oklch(0.56 0.32 250)` | 메쉬 5레이어 (좌하단 25% 75% 배치) |
| `colors.deep-sapphire` | 딥 사파이어 블루 | `#0066cc` | `rgba(0, 102, 204)` | `oklch(0.48 0.31 245)` | 메쉬 4레이어 및 완충부 (우하단/중하단) |

---

## 3. 구현 소스 코드 명세 (CSS Code Specification)

현재 globals.css에 활성화되어 가동 중인 최종 실구현 CSS 마크업 사양입니다.

### A. 배경 메쉬 카드 사양 (`.bg-premium-mesh`)
```css
/* 블루톤 프리미엄 메쉬 그라데이션 (위치 자연스럽게 조율 & 맑고 선명한 색상 구분 - 고채도 및 유기적 사선 레이아웃) */
.bg-premium-mesh {
  background-color: #f0f9ff; /* 맑고 화사한 초경량 스카이 베이스 (흰색 대비 눈부심 줄임) */
  background-image: 
    radial-gradient(circle at 20% 20%, rgba(165, 243, 252, 0.65) 0%, rgba(165, 243, 252, 0) 55%), /* 모서리 고정을 풀고 중앙/안쪽으로 자연스럽게 침투 */
    radial-gradient(circle at 60% 25%, rgba(56, 189, 248, 0.55) 0%, rgba(56, 189, 248, 0) 50%), /* 비대칭 유연 흐름 */
    radial-gradient(circle at 85% 35%, rgba(45, 212, 191, 0.58) 0%, rgba(45, 212, 191, 0) 55%),
    radial-gradient(circle at 80% 80%, rgba(0, 102, 204, 0.96) 0%, rgba(0, 102, 204, 0) 65%), /* 모서리 고정을 풀고 중앙/안쪽으로 자연스럽게 침투 */
    radial-gradient(circle at 25% 75%, rgba(0, 132, 255, 0.93) 0%, rgba(0, 132, 255, 0) 60%), /* 모서리 고정을 풀고 중앙/안쪽으로 자연스럽게 침투 */
    radial-gradient(circle at 45% 60%, rgba(0, 102, 204, 0.60) 0%, rgba(0, 102, 204, 0) 60%); /* 중앙 완충 지대로 흐름 연결 */
}
```

### B. 프리미엄 브랜드 텍스트 메쉬 사양 (`.gradient-text`)
```css
/* 블루톤 프리미엄 브랜드 텍스트 메쉬 그라데이션 (배경 메쉬와 위치 및 색상 1:1 완벽 싱크 적용 - 고채도 및 유기적 사선 레이아웃) */
.gradient-text {
  background-color: #ffffff;
  background-image: 
    radial-gradient(circle at 20% 20%, rgba(103, 232, 249, 0.95) 0%, rgba(103, 232, 249, 0) 55%), /* 비대칭 중앙 유입 */
    radial-gradient(circle at 60% 25%, rgba(56, 189, 248, 0.90) 0%, rgba(56, 189, 248, 0) 50%), /* 중앙부 유기적 흐름 */
    radial-gradient(circle at 85% 35%, rgba(20, 184, 166, 0.92) 0%, rgba(20, 184, 166, 0) 55%), /* 우측 사선 유입 */
    radial-gradient(circle at 80% 80%, rgba(0, 102, 204, 0.98) 0%, rgba(0, 102, 204, 0) 65%), /* 우하단 중심 안쪽 이동 */
    radial-gradient(circle at 25% 75%, rgba(0, 132, 255, 0.98) 0%, rgba(0, 132, 255, 0) 60%), /* 좌하단 중심 안쪽 이동 */
    radial-gradient(circle at 45% 60%, rgba(0, 102, 204, 0.85) 0%, rgba(0, 102, 204, 0) 60%); /* 중앙 완충 지대 생성 */
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  display: inline-block;
}
```

### C. 프리미엄 그라데이션 보더 사양 (`.gradient-border`)
```css
/* 블루톤 그라데이션 보더 — hex 기반 표준 문법 - 고채도 */
.gradient-border::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  background: linear-gradient(
    135deg,
    #67e8f9 0%,
    #0ea5e9 25%,
    #14b8a6 50%,
    #0066cc 75%,
    #0084ff 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}
```
