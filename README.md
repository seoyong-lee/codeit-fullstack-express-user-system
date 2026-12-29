# Express 유저 기능 만들기 · 수업 실습 저장소

상품·리뷰 API 서버에 회원가입, 로그인, 비밀번호 해싱, 세션, JWT, 토큰 갱신, Passport, 소셜 로그인(구글·카카오·네이버)을 단계별로 붙여 보는 수업 실습 저장소입니다. Express 5, Prisma 6, PostgreSQL로 만듭니다.

## 브랜치

단계마다 브랜치가 있습니다. 각 브랜치에는 **이름에 적힌 단계까지의 완성 코드**가 들어 있고, 다음 단계에서 구현할 자리에 `TODO` 주석이 있습니다. 그래서 어떤 단계를 실습할 때는 **바로 앞 브랜치에서 시작**하고, 완성 코드는 그 단계 이름의 브랜치에서 확인합니다.

| 브랜치 | 여기까지 완성된 내용 | 이 브랜치에서 시작하는 다음 단계 |
| --- | --- | --- |
| `0_init` (기본) | 프로젝트 초기 코드 (상품·리뷰 API) | 회원가입 |
| `1_signup` | 회원가입 | 로그인 |
| `2_login` | 로그인 | bcrypt 비밀번호 해싱 |
| `3_bcrypt` | bcrypt 비밀번호 해싱 | 세션 로그인 |
| `4_session-login` | 세션 로그인 | 세션 인가 미들웨어 |
| `5_session-auth` | 세션 인가 미들웨어 | JWT 액세스 토큰 발급 |
| `6_jwt` | JWT 액세스 토큰 발급 | JWT 인증·인가 |
| `7_jwt-auth` | JWT 인증·인가 | 리프레시 토큰으로 토큰 갱신 |
| `8_jwt-refresh` | 리프레시 토큰으로 토큰 갱신 | 리프레시 토큰 재발급 |
| `9_jwt-sliding` | 리프레시 토큰 재발급 | Passport 세션 인증 |
| `10_passport-session` | Passport 세션 인증 | Passport JWT 인증 |
| `11_passport-jwt` | Passport JWT 인증 | 구글 로그인 |
| `12_google-auth` | 구글 로그인 | 카카오 로그인 |
| `13_kakao-auth` | 카카오 로그인 | 네이버 로그인 |
| `14_naver-auth` | 네이버 로그인 | - |

`express-core-practice` 브랜치는 「Express 핵심 기능」 수업의 실습 파일로, 위 단계와 별개입니다. 사용법은 그 브랜치의 README에 있습니다.

## 실행하기

PostgreSQL 데이터베이스가 필요합니다.

```bash
npm install
cp .env.sample .env   # 아래 표를 보고 값을 채웁니다
npm run migrate       # 테이블 생성
npm run dev           # http://localhost:3000
```

### 환경 변수

| 변수 | 설명 | 필요한 브랜치 |
| --- | --- | --- |
| `PORT` | 서버 포트. `.env.sample`의 기본값은 3000 | 전체 |
| `DATABASE_URL` | PostgreSQL 연결 주소. 예: `postgresql://USER:PASSWORD@localhost:5432/DBNAME?schema=public` | 전체 |
| `SESSION_SECRET` | 세션 서명에 쓰는 임의의 문자열 | `4_session-login`부터 |
| `JWT_SECRET` | 액세스 토큰 서명에 쓰는 임의의 문자열 | `5_session-auth`부터 |
| `JWT_REFRESH_SECRET` | 리프레시 토큰 서명에 쓰는 임의의 문자열 | `8_jwt-refresh`부터 |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | 구글 OAuth 클라이언트 키 | `12_google-auth`부터 |
| `KAKAO_CLIENT_ID`, `KAKAO_CLIENT_SECRET` | 카카오 OAuth 클라이언트 키 | `13_kakao-auth`부터 |
| `NAVER_CLIENT_ID`, `NAVER_CLIENT_SECRET` | 네이버 OAuth 클라이언트 키 | `14_naver-auth` |

OAuth 키는 `.env.sample`에 없으므로 `.env`에 직접 추가합니다. 키가 없어도 서버는 실행되고, 해당 소셜 로그인만 동작하지 않습니다. 각 서비스의 개발자 콘솔에는 리다이렉트 주소를 `http://localhost:3000/auth/google/callback`, `/auth/kakao/callback`, `/auth/naver/callback`으로 등록합니다.

`.env`는 `.gitignore`에 들어 있어 커밋되지 않습니다.

## 요청 보내기

`http/` 폴더의 `user.http`, `product.http`, `review.http`에 테스트 요청이 있습니다. VS Code의 REST Client 확장으로 파일을 열어 요청을 보냅니다.

## 브랜치 바꾸기

작업한 내용이 지워지지 않도록 먼저 커밋한 뒤 원격 브랜치에서 새 브랜치를 만듭니다. 브랜치마다 패키지와 DB 스키마가 다르므로 옮긴 뒤에는 설치와 마이그레이션을 다시 실행합니다.

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c practice-login origin/1_signup   # 예: 로그인 단계를 1_signup에서 시작
npm install
npm run migrate
npm run dev
```

DB 스키마는 `8_jwt-refresh`(리프레시 토큰 컬럼)와 `12_google-auth`(소셜 로그인 컬럼)에서 바뀝니다.

## 완성 코드 확인하기

실습을 마친 뒤 그 단계 이름의 브랜치와 내 코드를 비교합니다.

```bash
git fetch origin
# 예: 로그인 단계를 마친 뒤 내 코드와 완성 코드 비교
git diff origin/2_login -- src/routes/userRouter.js src/services/userService.js
# 완성 코드 파일 내용만 보기
git show origin/2_login:src/services/userService.js
```
