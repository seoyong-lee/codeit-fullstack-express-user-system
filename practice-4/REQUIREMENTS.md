# 수업 실습 #4 — 에러 핸들러로 리팩터링

authentication이 직접 401을 응답하던 코드를 공통 에러 핸들러로 옮깁니다. 응답 결과는 그대로여야 합니다.

1. if 블록에서 `new Error('인증에 실패했습니다.')`를 만들고 `statusCode = 401`을 담습니다.
2. `throw error` 또는 `return next(error)`로 넘깁니다. next(error)만 쓰면 함수가 끝나지 않으므로 return을 붙입니다.
3. 기존 `res.status(401).json(...)`과 `return`을 지웁니다.
4. 모든 라우트 아래에 매개변수 4개짜리 에러 핸들러를 등록합니다.

## 확인 (`http/me.http`)
- isAuthenticated = false → 401 `{ "message": "인증에 실패했습니다." }`
- isAuthenticated = true → 200 `{ "id": 1, "username": "example_user" }`
- 터미널에 `Cannot set headers after they are sent` 에러가 없어야 합니다.
