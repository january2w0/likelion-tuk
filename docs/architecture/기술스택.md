# 기술 스택

## 전체 요약

| 레이어 | 기술 |
| --- | --- |
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS 4, **Zustand 5**, shadcn/ui, Framer Motion |
| Backend | Spring Boot 3.4+, Java 21 (LTS), Spring Security, JWT, JDBC Template, Swagger (OpenAPI 3.0) |
| Database | PostgreSQL 16+ |
| Storage | Cloudflare R2 (S3 Compatible) |
| Infrastructure | Vercel, Railway, GitHub Actions |
| Dev Tools | pnpm, Git, GitHub, IntelliJ IDEA, VS Code |

---

## Frontend

### 프레임워크 — Next.js 16 (App Router)
- `App Router` 기반의 최첨단 Next.js 환경
- `TypeScript`를 통한 강력한 타입 안정성 확보
- **Tailwind CSS 4**: Oxide 엔진 기반의 초고속 스타일링 및 단순화된 설정

### UI 및 상태 관리
- **Zustand 5**: 가볍고 직관적인 클라이언트 상태 관리
- **shadcn/ui**: Radix Primitives 기반의 고품질 UI 컴포넌트
- **Framer Motion**: 선언적 애니메이션 구현

---

## Backend

### 프레임워크 — Spring Boot 3.4+
- **Java 21 (LTS)**: Virtual Threads를 활용한 고성능 비동기 처리
- **Gradle**: 모던한 빌드 및 의존성 관리

### 보안 및 문서화
- **Spring Security + JWT**: 무상태(Stateless) 기반의 안전한 보안 체계
- **Swagger (Springdoc OpenAPI)**: 실시간 API 문서화 및 테스트

### 데이터 접근
- **JDBC Template**: 데이터베이스에 대한 세밀한 제어와 최적화된 성능 제공

---

## Database & Storage

### 데이터베이스 — PostgreSQL 16+
- 최신 성능 최적화 및 보안 기능이 적용된 PostgreSQL 16 버전 이상 사용
- Railway 및 GitHub Edu 혜택을 통한 클라우드 DB 운영

### 스토리지 — Cloudflare R2
- S3 호환 API 지원 및 비용 효율적인(월 10GB 무료) 오브젝트 스토리지

---

## Infrastructure & Dev Tools

### 배포 및 CI/CD
- **Vercel / Railway**: 서버리스 및 클라우드 네이티브 배포 환경
- **GitHub Actions**: 자동화된 빌드/배포 파이프라인

### 개발 도구
- **pnpm**: 효율적인 노드 패키지 관리
- **GitHub Edu**: 엔터프라이즈급 CI/CD 및 도메인 혜택 활용

---

📌 **관련 문서:** [아키텍처 개요](오버뷰.md) · [API 엔드포인트](엔드포인트.md)
