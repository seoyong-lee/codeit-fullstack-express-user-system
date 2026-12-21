# 수업 실습 #2 — 미들웨어 체인

`src/app.js`의 TODO 세 곳(logger, authentication, adminOnly)을 채웁니다. 라우트와 등록 코드는 고치지 않습니다.

| 미들웨어 | 할 일 |
| --- | --- |
| logger | `요청 경로: [경로], 시간: [ISO 시간]`을 출력하고 next() |
| authentication (인증) | Authorization 헤더가 없거나 `Bearer `로 시작하지 않으면 401 `인증이 필요합니다.` · 토큰이 validTokens에 없으면 401 `유효하지 않은 토큰입니다.` · 통과하면 next() |
| adminOnly (인가) | authentication 다음에 실행됩니다. role이 admin이 아니면 403 `접근 권한이 없습니다.` · 맞으면 next() |

## 확인
`http/posts.http`의 요청 ①~⑦을 보내 주석의 결과와 비교합니다. 터미널에는 요청마다 logger 한 줄이 찍힙니다.

## 힌트
- 토큰이 있는지는 `Object.hasOwn(validTokens, token)`으로 확인합니다. `validTokens[token]`만 보면 `toString` 같은 상속 속성 이름도 통과합니다.
- 토큰 객체는 교육용입니다. 실제 서비스에서는 JWT를 검증하거나 세션 저장소를 조회합니다.
