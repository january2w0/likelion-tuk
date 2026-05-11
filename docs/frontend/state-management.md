# 상태 관리

이 프로젝트는 **클라이언트 상태**와 **서버 상태**를 명확히 분리하여 관리합니다.

| 구분                | 도구           | 담당 데이터                                   |
| ------------------- | -------------- | --------------------------------------------- |
| **클라이언트 상태** | Zustand 5      | 실시간 시세, 봇 상태, UI 상태, WebSocket 연결 |
| **서버 상태**       | TanStack Query | CRUD 데이터 (봇 목록, 주문 내역, 분석 결과)   |

---

## Zustand 스토어 구조

### 스토어 목록

| 스토어              | 파일                         | 역할                       |
| ------------------- | ---------------------------- | -------------------------- |
| `useAuthStore`      | `store/useAuthStore.ts`      | 로그인/인증 상태, JWT 갱신 |
| `useDashboardStore` | `store/useDashboardStore.ts` | 잔고, 총 자산              |
| `useTradeStore`     | `store/useTradeStore.ts`     | 봇 상태, 체결 및 매매 상태 |
| `useMarketStore`    | `store/useMarketStore.ts`    | 실시간 시세                |
| `useWebSocketStore` | `store/useWebSocketStore.ts` | WebSocket 연결 상태 관리   |

### 코드 패턴

모든 스토어는 `subscribeWithSelector` 미들웨어를 사용합니다.

```typescript
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

interface MarketState {
  prices: Record<string, number>;
  setPrices: (prices: Record<string, number>) => void;
}

export const useMarketStore = create<MarketState>()(
  subscribeWithSelector((set) => ({
    prices: {},
    setPrices: (prices) => set({ prices }),
  })),
);
```

### 사용 시 주의사항

- **`useShallow` 필수:** 객체/배열 반환 시 불필요한 리렌더링 방지

```tsx
// ✅ 올바른 사용
import { useShallow } from "zustand/react/shallow";
const { prices, volume } = useMarketStore(
  useShallow((s) => ({ prices: s.prices, volume: s.volume })),
);

// ✅ 원시값은 useShallow 불필요
const totalAsset = useDashboardStore((s) => s.totalAsset);
```

- **렌더링 중 상태 변경 금지:** 컴포넌트 렌더링 도중 `set()` 호출 금지
- **API 호출 금지:** 스토어는 순수 상태만 관리, HTTP 요청은 TanStack Query에서 처리

---

## TanStack Query 패턴

### Query Key 팩토리

도메인별로 분리된 파일에서 queryKey를 관리합니다. **배럴 파일(`index.ts`) 사용 금지.**

```
frontend/src/lib/queries/
├── bots.ts          # BOT_KEYS, useBots(), useBot(id)
├── orders.ts        # ORDER_KEYS, useOrders()
├── analytics.ts     # ANALYTICS_KEYS, useSummary()
└── exchange-keys.ts # EXCHANGE_KEY_KEYS
```

```typescript
// lib/queries/bots.ts
export const BOT_KEYS = {
  all: ["bots"] as const,
  detail: (id: string) => ["bots", id] as const,
};
```

### Suspense 기반 데이터 패칭

`useQuery`의 `isLoading` 체크 대신 `useSuspenseQuery` + `<Suspense>` 조합을 사용합니다.

```tsx
// ✅ 선언적 패턴 (권장)
function BotList() {
  const { data } = useSuspenseQuery<Bot[]>({
    queryKey: BOT_KEYS.all,
    queryFn: () => api.get("/api/v1/bots").then((r) => r.data),
  });
  return <div>{data.map(...)}</div>;
}

// 부모 컴포넌트에서 Suspense로 감싸기
<Suspense fallback={<WidgetSkeleton />}>
  <BotList />
</Suspense>
```

### 제네릭 타입 명시

타입 추론 성능과 런타임 안전성을 위해 응답 타입을 항상 명시합니다.

```typescript
// ✅ 제네릭 타입 명시
const { data } = useSuspenseQuery<Bot[]>({ ... });

// ❌ 타입 생략
const { data } = useSuspenseQuery({ ... });
```

---

## HTTP 클라이언트

| 환경                       | 파일                | 특징                                    |
| -------------------------- | ------------------- | --------------------------------------- |
| **CSR** (Client Component) | `lib/api.ts`        | Axios + 인터셉터 (Auto redirect on 401) |
| **RSC** (Server Component) | `lib/server-api.ts` | `next/headers` 쿠키 수동 첨부           |

```typescript
// CSR에서 사용
import { api } from "@/lib/api";
const response = await api.get<Bot[]>("/api/v1/bots");

// RSC에서 사용
import { getServerApi } from "@/lib/server-api";
const serverApi = await getServerApi();
const response = await serverApi.get<Bot[]>("/api/v1/bots");
```

---

## 데이터 흐름 요약

```mermaid
flowchart LR
    subgraph 서버_상태["서버 상태 (CRUD)"]
        TQ[TanStack Query]
        API[REST API]
        TQ -->|fetch/mutate| API
    end

    subgraph 클라이언트_상태["클라이언트 상태 (실시간)"]
        WS[WebSocket]
        ZS[Zustand Store]
        WS -->|메시지 수신| ZS
    end

    API --> UI[React 컴포넌트]
    ZS --> UI
```

---

📌 **관련 문서:** [컴포넌트 아키텍처](component-architecture.md) · [실시간 데이터](realtime-data.md)
