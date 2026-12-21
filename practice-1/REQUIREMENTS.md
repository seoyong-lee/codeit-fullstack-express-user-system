# 수업 실습 #1 — 사용자 API

`src/app.js`의 문제 1~4 빈 핸들러를 채웁니다.

| 엔드포인트 | 하는 일 | 응답 |
| --- | --- | --- |
| GET /users | minAge가 없으면 전체, 있으면 그 나이 이상만 | 200 · minAge가 0 이상의 숫자가 아니면 400 |
| GET /users/:id | id가 일치하는 사용자 | 200 · 없으면 404 |
| POST /users | name과 age로 추가 (age는 0 이상의 정수) | 201 · name이 없거나 age가 잘못되면 400 |
| PATCH /users/:id | name과 age만 수정 (id 등 다른 값은 무시) | 200 · 없으면 404 · age가 잘못되면 400 |

## 확인
`http/users.http`의 요청 ①~⑩을 차례로 보내 주석에 적힌 상태 코드가 오는지 확인합니다.

## 힌트
- 일찍 응답할 때는 `return res.status(...)`처럼 return을 붙입니다.
- `req.params.id`와 `req.query.minAge`는 문자열입니다. `Number()`로 바꿔 비교합니다.
- `const { name, age } = req.body ?? {};` 본문이 없을 때 `req.body`는 undefined입니다.
