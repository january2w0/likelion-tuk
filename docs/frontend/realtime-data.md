# 실시간 데이터

이 프로젝트의 실시간 데이터는 **WebSocket 2채널(백엔드 Private)** 구독과 **TradingView 차트 엔진(거래소 Public 직접 연결)**으로 구성됩니다.

---

## WebSocket 아키텍처

### 채널 구조

| 채널        | 데이터                    | 업데이트 주기         |
| ----------- | ------------------------- | --------------------- |
| `bot`       | 봇 상태 변경, 매매 체결   | 이벤트 기반 (즉시)    |
| `portfolio` | 잔고 변동, 총 자산        | 체결 즉시 + 주기적 갱신 |

### 연결 흐름

```mermaid
sequenceDiagram
    participant Client as 브라우저
    participant Auth as POST /api/auth/ws-ticket
    participant WS as ws://server/ws/{channel}

    Client->>Auth: JWT 쿠키 + CSRF 토큰
    Auth-->>Client: ticket (30초 유효, 1회용)
    Client->>WS: ?ticket=xxx
    WS-->>Client: 연결 수립
    loop 실시간 데이터
        WS-->>Client: JSON 메시지
    end
```

### useWebSocketStore

모든 WebSocket 연결은 `useWebSocketStore`를 통해 중앙 관리됩니다.

```typescript
// 컴포넌트에서 직접 new WebSocket() 생성 금지!
const { connect, disconnect } = useWebSocketStore();

// 연결
connect("bot"); // 내부적으로 ticket 발급 → ws 연결
connect("portfolio");

// 해제
disconnect("bot");
disconnect("portfolio");
```

### WebSocketProvider 마운트 위치

무한 401 리다이렉트를 방지하기 위해, 인증이 보장된 레이아웃에서만 마운트합니다.

```tsx
// ✅ (dashboard)/layout.tsx — 인증 후 접근 가능한 영역
export default function DashboardLayout({ children }) {
  return (
    <WebSocketProvider>
      <Sidebar />
      <main>{children}</main>
    </WebSocketProvider>
  );
}
```

### 재연결 전략 (Exponential Backoff)

```
연결 끊김 → 1초 후 재시도 → 2초 → 4초 → 8초 → ... → MAX_RETRIES 초과 시 "dead" 상태
```

- **"dead" 상태:** 무한 리렌더링 차단, `sonner` 토스트로 사용자에게 새로고침 권고
- 재연결 로직은 단일 배열 반복으로 간소화 (중첩 루프 금지)
- `sockets` 객체는 `Partial<Record<Channel, WebSocket>>`으로 엄격 타입 적용

### 메시지 처리 파이프라인

```
WebSocket 메시지 수신
  → useWebSocketStore에서 메시지 파싱
  → 채널별 Zustand 스토어 업데이트 (dispatch)
  → 구독 중인 React 컴포넌트 리렌더링
```

| 채널        | 타깃 스토어         | 업데이트 내용           |
| ----------- | ------------------- | ----------------------- |
| `bot`       | `useTradeStore`     | 봇 상태, 체결 내역 갱신 |
| `portfolio` | `useDashboardStore` | 잔고, 총 자산 갱신      |

---

## 차트 실시간 데이터

### TradingView Lightweight Charts 5.x

차트 컴포넌트는 `useRef`로 인스턴스를 관리하며, REST + WebSocket 이중 데이터 소스를 사용합니다.

```mermaid
flowchart LR
    REST["REST /api/v1/analytics/candles"] -->|히스토리컬 OHLCV| CHART["series.setData(...)"]
    WS["거래소 Public WS (useCandleStream)"] -->|실시간 캔들| UPDATE["series.update(bar)"]
    CHART --> RENDER["차트 렌더링"]
    UPDATE --> RENDER
```

### 핵심 규칙

| 규칙            | 설명                                                       |
| --------------- | ---------------------------------------------------------- |
| 인스턴스 관리   | `useRef<IChartApi>` — 리렌더링 시 재생성 금지              |
| 데이터 업데이트 | `series.update(bar)` — 전체 재로드 금지                    |
| 데이터 정밀도   | 거래량(Volume) 소수점 3자리(0.000) 표출                     |
| 시간 관리       | 모든 타임스탬프는 **초(Seconds)** 단위로 통일               |
| 시리즈 추가     | 5.x API: `chart.addSeries(CandlestickSeries, options)`     |
| 마커 추가       | 5.x API: `createSeriesMarkers(series, markers)`            |
| 반응형          | `ResizeObserver`로 부모 크기 감지 → `chart.applyOptions()` |
| 클린업          | 언마운트 시 `chart.remove()` 필수                          |

### 차트 컴포넌트 생명주기

단일 컴포넌트 내부에서 `useEffect`와 `useRef`를 사용하여 전체 수명주기를 제어합니다.

```
유저 진입 (TradingViewChart)
  → createChart(container, options)로 차트 인스턴스 초기화
  → chart.addSeries(CandlestickSeries)
  → REST로 히스토리 로드 (then 체이닝) → Ref에 직접 할당 후 series.setData()
  → useCandleStream 훅으로 거래소 WS 직결 구독 → 어댑터에서 정제된 OHLCV 수신
  → series.update()를 통해 실시간 캔들 갱신 (서버 사이드 계산값 신뢰)
  → 체결 내역(Store) 구독하여 마커 오버레이 (setMarkers)

언마운트
  → chart.remove() 및 옵저버(ResizeObserver 등) 해제
```

### 예외 사항

- **백테스팅 차트:** 정적 데이터만 사용, WebSocket 불필요
- **스파크라인 (썸네일):** Lightweight Charts 대신 SVG 직접 렌더링 가능

---

📌 **관련 문서:** [상태 관리](state-management.md) · [WebSocket 명세](../api/websocket.md) · [데이터 흐름도](../architecture/data-flow.md)
