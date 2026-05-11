# 컴포넌트 아키텍처

## RSC + AsyncWidgetWrapper 분리 패턴

이 프로젝트는 Next.js 16 App Router의 Server Component(RSC)와 Client Component를 명확히 분리합니다. Suspense/ErrorBoundary를 직접 사용하는 대신, 이를 캡슐화한 `AsyncWidgetWrapper`를 통해 에러 격리와 로딩 상태를 일괄 처리합니다.

```mermaid
flowchart TB
    subgraph RSC["Server Component (page.tsx)"]
        META["export metadata"]
        AWW["AsyncWidgetWrapper"]
    end

    subgraph AWW_INNER["AsyncWidgetWrapper 내부"]
        EB["ErrorBoundary"]
        SUSPENSE["Suspense"]
        EB --> SUSPENSE
    end

    subgraph Client["Client Component"]
        CV["ClientView 또는 개별 위젯"]
    end

    AWW --> EB
    SUSPENSE --> Client
```

### 핵심 규칙

- **`page.tsx`** — Server Component. `metadata`를 export하고, `AsyncWidgetWrapper`로 클라이언트 컴포넌트를 감싸 호출
- **`AsyncWidgetWrapper`** — `ErrorBoundary` + `Suspense`를 캡슐화한 래퍼. 에러 격리와 로딩 상태를 일괄 처리
- **`*ClientView.tsx`** — Client Component. `"use client"` 선언 후 상태/이벤트/Store 로직 담당

### 페이지별 패턴

프로젝트 내에서 두 가지 패턴이 공존합니다:

| 패턴                | 사용 페이지                        | 설명                                                 |
| ------------------- | ---------------------------------- | ---------------------------------------------------- |
| **ClientView 위임** | trading, analytics, logs, settings | 페이지 전체 로직을 `ClientView`에 위임               |
| **위젯 직접 배치**  | 메인 대시보드 (`/`)                | RSC에서 개별 위젯을 `AsyncWidgetWrapper`로 직접 배치 |

### 예시 1: ClientView 위임 패턴 (trading 페이지)

```tsx
// app/(dashboard)/trading/page.tsx (Server Component)
export const metadata: Metadata = { title: "트레이딩 | Trading Dashboard" };

export default function TradingPage() {
  return (
    <AsyncWidgetWrapper fallback={<PageSkeleton />}>
      <TradingClientView />
    </AsyncWidgetWrapper>
  );
}
```

### 예시 2: 위젯 직접 배치 패턴 (대시보드 페이지)

```tsx
// app/(dashboard)/page.tsx (Server Component)
export const metadata: Metadata = { title: "대시보드 | Trading Dashboard" };

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-12 gap-4">
      <AsyncWidgetWrapper fallback={<WidgetSkeleton className="h-32" />}>
        <PortfolioCard exchange="BINANCE" />
      </AsyncWidgetWrapper>
      <AsyncWidgetWrapper fallback={<WidgetSkeleton className="h-32" />}>
        <BotStatusPanel />
      </AsyncWidgetWrapper>
      {/* ... 각 위젯마다 AsyncWidgetWrapper로 개별 래핑 */}
    </div>
  );
}
```

## 디렉토리 구조

```
frontend/src/
├── app/
│   ├── (auth)/               # 인증 페이지 (로그인)
│   │   ├── layout.tsx
│   │   └── login/page.tsx
│   ├── (dashboard)/          # 대시보드 보호 영역
│   │   ├── layout.tsx        # Sidebar + Header + WebSocketProvider
│   │   ├── page.tsx          # 메인 대시보드
│   │   ├── trading/page.tsx
│   │   ├── analytics/page.tsx
│   │   ├── settings/page.tsx
│   │   └── logs/page.tsx
│   ├── layout.tsx            # 루트 레이아웃
│   └── globals.css           # Tailwind + shadcn 테마 변수
│
├── components/
│   ├── ui/                   # shadcn/ui (자동 생성, 수정 지양)
│   ├── layout/               # 공통 레이아웃 (Sidebar, Header, Footer)
│   ├── views/                # 페이지별 ClientView 모음
│   │   ├── TradingClientView.tsx
│   │   ├── AnalyticsClientView.tsx
│   │   ├── SettingsClientView.tsx
│   │   └── LogsClientView.tsx
│   ├── dashboard/            # 대시보드 위젯 + AsyncWidgetWrapper
│   ├── trading/              # 트레이딩 제어판 컴포넌트
│   └── charts/               # 차트 래퍼 컴포넌트
│
└── ...
```

## 컴포넌트 계층 구조

```mermaid
graph TB
    RootLayout["layout.tsx<br/>(루트)"]
    AuthLayout["(auth)/layout.tsx"]
    DashLayout["(dashboard)/layout.tsx<br/>Sidebar + Header + WSProvider"]

    RootLayout --> AuthLayout
    RootLayout --> DashLayout

    DashLayout --> DashPage["page.tsx<br/>위젯 직접 배치"]
    DashLayout --> TradingPage["trading/page.tsx"]
    DashLayout --> AnalyticsPage["analytics/page.tsx"]

    DashPage -->|AsyncWidgetWrapper| BotStatus["BotStatusPanel"]
    DashPage -->|AsyncWidgetWrapper| Portfolio["PortfolioCard"]
    DashPage -->|AsyncWidgetWrapper| Chart1["TradingViewChart"]
    TradingPage -->|AsyncWidgetWrapper| TradeView["TradingClientView"]

    TradeView --> Override["ManualOverridePanel"]
    TradeView --> Chart2["TradingViewChart"]
```

## 라우트 그룹

| 그룹          | 경로                                                | 용도               | 인증 |
| ------------- | --------------------------------------------------- | ------------------ | ---- |
| `(auth)`      | `/login`                                            | 로그인 페이지      | ❌   |
| `(dashboard)` | `/`, `/trading`, `/analytics`, `/settings`, `/logs` | 대시보드 보호 영역 | ✅   |

### 인증 보호

- `(dashboard)/layout.tsx`에 `AuthGuard` 컴포넌트가 인증 상태 확인
- Zustand persist 사용 시 `isMounted` 체크로 Hydration 깜박임 방지
- 인증 필요 페이지에 `export const dynamic = "force-dynamic"` 선언 (SSG 빌드 오류 방지)

## 스타일링 컨벤션

| 규칙              | 설명                                                                           |
| ----------------- | ------------------------------------------------------------------------------ |
| **클래스 병합**   | 반드시 `cn()` 유틸리티 사용 (`@/lib/utils`)                                    |
| **색상**          | shadcn CSS 변수 (`--primary`, `--muted`) + 시맨틱 변수 (`--success`, `--loss`) |
| **다크 모드**     | `next-themes` `forcedTheme="dark"` 고정                                        |
| **애니메이션**    | Framer Motion `motion.div`                                                     |
| **인라인 스타일** | ❌ 사용 금지 — Tailwind 클래스만                                               |

---

📌 **관련 문서:** [상태 관리](state-management.md) · [실시간 데이터](realtime-data.md)
