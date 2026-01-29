# Docker 실행 가이드

## 1. 실행 방법

다음 명령어로 앱과 데이터베이스를 실행합니다.

```bash
docker-compose up -d --build
```

## 2. 데이터베이스 설정 (기존 DB 사용)

이 설정은 **호스트 머신에 이미 실행 중인 MySQL (Port 3306)**을 바라보도록 설정되어 있습니다 (`host.docker.internal`).

- 별도의 DB 컨테이너를 실행하지 않으며, 기존 `gwDB` 등의 데이터베이스를 그대로 사용합니다.
- `vt_groupware` 스키마가 존재해야 합니다.

**DB 스키마가 없다면? (로컬에서 생성)**

```bash
# 로컬에서 실행 (호스트 머신의 DB에 접속)
npx prisma db push
```

## 3. 컨테이너 상태 확인

```bash
docker-compose ps
```

- App: http://localhost:3000
- DB: localhost:3306
