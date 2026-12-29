# 수업 실습 #2 — 인증·인가 미들웨어 구현하기

미들웨어 세 개를 완성한 뒤 같은 코드를 두 번 고칩니다. 고칠 파일은 `start/src/app.js` 하나이고,
세 단계 모두 `http/posts.http`의 요청 7개가 같은 결과를 내야 합니다.

## 실행

```bash
npm run p2            # 시작 코드
npm run p2:step1      # 1단계까지 끝난 코드
npm run p2:step2      # 2단계까지 끝난 코드
npm run p2:solution   # 3단계까지 끝난 정답 코드
```

단계를 시간 안에 끝내지 못했다면 `step1/src/app.js`나 `step2/src/app.js`의 내용을
`start/src/app.js`에 복사하고 다음 단계부터 이어서 합니다.

## 1단계 · 미들웨어 체인 완성

| 미들웨어 | 할 일 |
|---|---|
| `logger` | `요청 경로: [경로], 시간: [시간]` 형식으로 출력하고 `next()` 호출 |
| `authentication` | `Authorization` 헤더의 Bearer 토큰 확인. 헤더가 없으면 401 `인증이 필요합니다.`, 토큰이 `validTokens`에 없으면 401 `유효하지 않은 토큰입니다.` |
| `adminOnly` | 토큰의 role이 admin인지 확인. 아니면 403 `접근 권한이 없습니다.` |

## 2단계 · req.user로 값 전달

1단계 코드는 `authentication`, `adminOnly`, `/posts` 핸들러가 각자 헤더에서 토큰을 꺼냅니다.

- `authentication`은 검사를 통과하면 `req.user`에 사용자 정보를 넣고 `next()`를 호출합니다.
- `adminOnly`는 토큰을 다시 읽지 않고 `req.user.role`만 확인합니다.
- `GET /posts` 핸들러는 토큰을 읽는 두 줄을 지우고 `req.user.username`을 씁니다.

## 3단계 · 공통 에러 핸들러

- 401 두 곳과 403 한 곳은 직접 응답하지 않고, 상태 코드를 `statusCode`에 담은 에러 객체를
  `return next(error)` 또는 `throw error`로 넘깁니다.
- 모든 라우트 아래에 매개변수 네 개짜리 공통 에러 핸들러를 등록합니다.
- 응답의 상태 코드와 메시지는 2단계와 같아야 합니다.

## 완료 조건

| 요청 | 결과 |
|---|---|
| ① `GET /` | 200 |
| ② `GET /posts` (헤더 없음) | 401 · 인증이 필요합니다. |
| ③ `GET /posts` (wrong-token) | 401 · 유효하지 않은 토큰입니다. |
| ④ `GET /posts` (toString) | 401 · 유효하지 않은 토큰입니다. |
| ⑤ `GET /posts` (token123) | 200 · username: user1 |
| ⑥ `GET /stats` (token123) | 403 · 접근 권한이 없습니다. |
| ⑦ `GET /stats` (admin456) | 200 · totalPosts: 2 |

## 도전 과제

없는 경로로 요청이 오면 404 `요청한 경로를 찾을 수 없습니다.`를 공통 에러 핸들러로 응답합니다.
