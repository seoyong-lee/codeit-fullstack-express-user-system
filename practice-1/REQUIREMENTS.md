# 수업 실습 #1 — 사용자 API 구현하기

임시 사용자 데이터로 사용자 API 네 개를 완성합니다. 고칠 파일은 `start/src/app.js` 하나입니다.

## 실행

```bash
npm run p1            # 시작 코드
npm run p1:solution   # 정답 코드
```

## 만들 API

| 엔드포인트 | 하는 일 | 응답 |
|---|---|---|
| `GET /users` | `minAge`가 있으면 그 나이 이상만, 없으면 전체 | 200 · `minAge`가 잘못되거나 비어 있으면 400 |
| `GET /users/:id` | id가 일치하는 사용자 | 200 · 없으면 404 |
| `POST /users` | `name`, `age`로 추가 (`age`는 0 이상의 정수) | 201 · 잘못되면 400 |
| `PATCH /users/:id` | `name`, `age`만 수정해 응답 (`age`는 0 이상의 정수) | 200 · 잘못되면 400 · 없으면 404 |

## 완료 조건

`http/users.http`의 요청 10개를 차례로 보냈을 때 각 요청 제목에 적힌 결과가 나옵니다.
서버를 다시 실행한 직후에 ①부터 순서대로 보내야 ⑧의 id가 4입니다.

## 힌트

- 조건에 따라 즉시 응답해야 한다면 `return`으로 함수를 종료합니다.
- `const { name, age } = req.body ?? {}`로 본문이 없는 요청을 막습니다.
- `Number('')`는 0입니다. `minAge`가 빈 값이 아닌 문자열인지 먼저 확인합니다.
- `Object.assign(user, req.body)`는 id까지 덮어쓸 수 있습니다.
