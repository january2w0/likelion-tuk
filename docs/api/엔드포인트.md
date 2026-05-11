# REST API 엔드포인트

## 베이스 URL

- **로컬 개발:** `http://localhost:8080`
- **배포 환경:** `https://server-production.up.railway.app` (Railway 예시)

## 인증 방식

- 🔓 공개 — 인증 불필요
- ✅ 인증 — JWT 토큰 필요
- 🔒 관리자 — 관리자 권한 필요 (JWT)

---

## 엔드포인트 목록

### 인증 (`/api/auth`)

| Method | Path               | 인증 | 설명                          |
| ------ | ------------------ | ---- | ----------------------------- |
| POST   | `/api/auth/login`  | 🔓   | 관리자 로그인 및 JWT 발급     |

---

### 트랙 (`/api/tracks`)

| Method | Path                  | 인증 | 설명                          |
| ------ | --------------------- | ---- | ----------------------------- |
| GET    | `/api/tracks`         | 🔓   | 트랙 목록 조회 (기획, 디자인 등) |
| GET    | `/api/tracks/{slug}`  | 🔓   | 특정 트랙 상세 정보 조회      |

---

### 프로젝트 (`/api/projects`)

| Method | Path                  | 인증 | 설명                          |
| ------ | --------------------- | ---- | ----------------------------- |
| GET    | `/api/projects`       | 🔓   | 프로젝트 전체 목록 조회       |
| GET    | `/api/projects/{id}`  | 🔓   | 특정 프로젝트 상세 정보 조회  |
| POST   | `/api/projects`       | 🔒   | 신규 프로젝트 등록            |
| DELETE | `/api/projects/{id}`  | 🔒   | 프로젝트 삭제                 |

---

### 아카이브 (`/api/archive`)

| Method | Path                  | 인증 | 설명                          |
| ------ | --------------------- | ---- | ----------------------------- |
| GET    | `/api/archive`        | 🔓   | 사진 및 세션 활동 기록 조회   |
| POST   | `/api/archive/upload` | 🔒   | 사진 업로드 (R2 저장소 사용)  |

---

## 공통 규칙

- 모든 데이터 필드명은 **`camelCase`**를 사용합니다.
- 인증 실패 시 `401 Unauthorized`를 반환합니다.
- 권한 부족 시 `403 Forbidden`을 반환합니다.
- 에러 응답 형태:

```json
{
  "message": "에러 메시지"
}
```
