# 시스템 아키텍처 개요

멋쟁이사자처럼 한국공학대학교(TUK) 12기 활동을 소개하고 프로젝트 아카이빙을 위한 공식 웹사이트 시스템입니다.

## 시스템 구성도

```mermaid
graph TB
    subgraph Client["🖥️ 브라우저"]
        UI[Next.js App Router]
    end

    subgraph Frontend["Frontend (Vercel)"]
        NEXT[Next.js 16]
    end

    subgraph Backend["Backend (Railway)"]
        SB[Spring Boot 3.4+]
        SEC[Spring Security / JWT]
    end

    subgraph Storage["External Services"]
        PG[(PostgreSQL)]
        R2[Cloudflare R2]
    end

    UI -->|HTTPS| NEXT
    UI -->|REST API / JWT| SB
    SB -->|JDBC| PG
    SB -->|S3 API| R2
```

## 페이지 구조

| 경로 | 성격 | 데이터 페칭 |
| --- | --- | --- |
| `/` | 랜딩 페이지 (인트로, 활동 로드맵) | SSG |
| `/projects` | 프로젝트 아카이브 (기수별 필터링) | API |
| `/archive` | 활동 기록 (세션 가이드, 사진 로그) | API + R2 |
| `/docs` | 기술 문서 (트랙별 가이드, 위키) | SSG + MDX |
| `/design-system` | 디자인 시스템 가이드 (토큰 및 컴포넌트) | Static |
| `/admin/*` | 관리자 대시보드 (콘텐츠 관리) | JWT 인증 |

---

## 프로젝트 디렉토리 구조

### Frontend (`frontend`)
```
likelion-tuk/
└── frontend/                       # Next.js 16 (App Router)
    ├── src/
    │   ├── app/
    │   │   ├── (main)/             # 공통 레이아웃(GNB/Footer) 적용 라우트
    │   │   │   ├── page.tsx        # 랜딩 (Hero, About, Roadmap 등)
    │   │   │   ├── projects/       # 프로젝트 아카이브
    │   │   │   ├── archive/        # 사진 + 세션 기록
    │   │   │   ├── docs/           # 기술 문서 (OpenAI Docs 스타일)
    │   │   │   └── design-system/  # 디자인 시스템 카탈로그 (NEW)
    │   │   ├── layout.tsx          # 최상위 Root Layout
    │   │   └── globals.css         # 전역 스타일 (Tailwind CSS 4, OKLCH 적용)
    │   ├── components/             # 컴포넌트
    │   │   ├── ui/                 # shadcn/ui 기반 컴포넌트
    │   │   ├── home/               # 메인 페이지 섹션 컴포넌트
    │   │   ├── navbar.tsx          # 상단 내비게이션
    │   │   └── footer.tsx          # 하단 푸터
    │   ├── lib/                    # 유틸리티 (utils.ts 등)
    │   ├── hooks/                  # 커스텀 훅 (use-toast.ts 등)
    │   └── data/                   # 임시/초기 데이터
    └── package.json
```

### Backend (`backend`)
```
likelion-tuk/
└── backend/                        # Spring Boot 3
    └── src/main/java/com/likelion/tuk/
        ├── LikelionApplication.java
        ├── global/                 # 공통 및 설정
        │   ├── config/
        │   │   ├── SecurityConfig.java # JWT 및 보안 설정
        │   │   └── CorsConfig.java     # CORS 허용 설정
        │   ├── auth/               # 인증 유틸리티
        │   │   └── JwtUtil.java        # JWT 생성 및 검증 유틸
        │   └── common/             # 공용 응답 및 예외 처리
        └── domain/                 # 비즈니스 도메인
            ├── auth/               # 인증 비즈니스
            │   ├── AuthController.java # POST /api/auth/login
            │   └── AuthService.java    # 로그인 로직
            ├── project/            # 프로젝트 관리
            │   ├── ProjectController.java # GET/POST /api/projects
            │   ├── ProjectService.java
            │   └── ProjectRepository.java # JDBC Template 기반 DB 접근
            └── archive/            # 아카이브 관리
                ├── ArchiveController.java # GET/POST /api/archive
                └── ArchiveService.java
```

## 서비스 간 통신 및 배포

| 구분 | 내용 |
| :--- | :--- |
| **데이터 연동** | mock JSON 데이터를 실제 Spring Boot API로 교체 |
| **인증 방식** | Spring Security + JWT 기반의 Stateless 인증 |
| **인프라** | Vercel (FE) + Railway (BE + PostgreSQL) |
| **파일 저장** | Cloudflare R2 (S3 호환 API)를 통한 이미지 관리 |
| **CI/CD** | GitHub Actions를 통한 자동 빌드 및 배포 |
