# 로컬 개발 환경 세팅

## 사전 요구 사항

| 도구           | 최소 버전 | 설치 확인          |
| -------------- | --------- | ------------------ |
| **Node.js**    | 18+       | `node -v`          |
| **pnpm**       | 9+        | `pnpm -v`          |
| **Python**     | 3.12+     | `python --version` |
| **uv**         | 최신      | `uv --version`     |
| **PostgreSQL** | 16+       | `psql --version`   |
| **Make**       | —         | `make --version`   |

> 💡 PostgreSQL은 Docker로 대체 가능합니다 (`docker compose`로 DB만 띄우기).

---

## 1단계: 저장소 클론

```bash
git clone <repository-url>
cd trading-dashboard
```

## 2단계: 백엔드 세팅

```bash
cd backend

# Python 의존성 설치
uv sync

# 환경 변수 설정
cp .env.example .env
# .env 파일을 열어 DB 접속 정보, SECRET_KEY 등을 수정
# 이 프로젝트는 `.env.development`/`.env.production` 대신 단일 `.env`를 표준으로 사용

# DB 마이그레이션
uv run alembic upgrade head

# 초기 관리자 계정 생성
uv run python -m app.cli.create_admin --update

# 개발 서버 실행
uv run uvicorn "app.bootstrap.app:create_app" --factory --host 0.0.0.0 --port 8000 --reload
```



## 3단계: 프론트엔드 세팅

```bash
cd frontend

# Node 패키지 설치
pnpm install

# 개발 서버 실행
pnpm dev
```

## 4단계: 전체 스택 동시 실행 (선택)

프로젝트 루트에서 Makefile을 사용할 수 있습니다.

```bash
# 백엔드 + 프론트엔드 동시 실행
make dev

# 또는 개별 실행
make dev-backend
make dev-frontend
```

---

## Makefile 명령어 레퍼런스

| 명령어                      | 설명                                     |
| --------------------------- | ---------------------------------------- |
| `make dev`                  | 백엔드 + 프론트엔드 동시 실행            |
| `make dev-backend`          | 백엔드만 실행 (`0.0.0.0:8000`)           |
| `make dev-frontend`         | 프론트엔드만 실행 (`:3000`)              |
| `make lint`                 | ruff (백엔드) + tsc (프론트엔드) 린트    |
| `make format`               | ruff 포맷 + 자동 수정                    |
| `make typecheck`            | ty (백엔드) + tsc (프론트엔드) 타입 체크 |
| `make test`                 | pytest 실행                              |
| `make test-cov`             | pytest + 커버리지 리포트                 |
| `make migrate`              | Alembic 마이그레이션 적용                |
| `make migration msg="설명"` | 새 마이그레이션 생성                     |
| `make build`                | Docker Compose 빌드                      |
| `make up`                   | Docker Compose 시작                      |
| `make down`                 | Docker Compose 중지                      |
| `make clean`                | 캐시 정리 (`__pycache__`, `.next` 등)    |

---

## 트러블슈팅

### DB 연결 실패

```
sqlalchemy.exc.OperationalError: could not connect to server
```

- PostgreSQL이 실행 중인지 확인: `pg_isready`
- `.env`의 `DATABASE_URL` 값 확인
- Docker DB 사용 시: `docker compose -f docker/docker-compose.yml up db -d`

### Module not found 에러

```
ModuleNotFoundError: No module named 'app'
```

- `uv sync`로 의존성 재설치
- `backend/app/` 폴더가 올바른 위치에 있는지 확인

### pnpm install 실패

```
ERR_PNPM_PEER_DEP_ISSUES
```

- `node -v`로 Node.js 18+ 확인
- `pnpm install --force`로 재시도

### Alembic 마이그레이션 오류

- 새 ORM 모델을 추가했다면 `app/db/models/__init__.py`에서 import 등록 필요
- `make migration msg="설명"`으로 마이그레이션 생성 후 `make migrate` 적용

---

📌 **관련 문서:** [Docker 배포](docker-deployment.md) · [환경 변수 레퍼런스](environment-variables.md)
