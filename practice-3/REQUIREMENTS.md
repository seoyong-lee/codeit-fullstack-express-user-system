# 수업 실습 #3 — Express 프로젝트 모듈화하기

한 파일로 된 `start/src/app.js`를 동작은 그대로 둔 채 파일 네 개로 나눕니다.

## 실행

```bash
npm run p3            # 시작 코드
npm run p3:solution   # 정답 코드
```

## 분리 후 파일

| 파일 | 내용 |
|---|---|
| `src/middlewares/logger.js` | 요청 로깅 미들웨어 |
| `src/routes/user.js` | `/users` 라우트와 users 데이터 |
| `src/routes/product.js` | `/products` 라우트와 products 데이터 |
| `src/app.js` | 미들웨어 등록, 라우터 연결, 서버 실행 |

## 순서

1. 라우트를 `express.Router()`로 묶습니다.
2. `app.use('/users', userRouter)`로 연결하고 라우터 안의 경로에서 `/users`를 뗍니다.
3. 파일로 옮기고 `export default`와 `import`로 연결합니다. import 경로에는 `.js`까지 씁니다.
4. 같은 요청을 보내 분리 전과 결과가 같은지 확인합니다.

`GET /users/:id`는 강사가 먼저 옮깁니다. 나머지 사용자 라우트, 상품 라우터, logger를 직접 옮깁니다.

## 완료 조건

- `http/shop.http`의 요청 4개가 분리 전과 같은 상태 코드와 본문을 응답합니다.
- 요청 4번에 서버 로그 `요청 로깅 미들웨어 실행`이 4줄 출력됩니다.
- `src/app.js`에는 라우트 핸들러가 남아 있지 않습니다.
