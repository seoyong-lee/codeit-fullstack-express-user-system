# 자율 실습 풀이

수업 중에는 요구사항만 안내합니다(덱 부록 A2·A3). 각 폴더의 `app.js`를 프로젝트의 `src/app.js` 자리에 두고 `npm run dev`로 실행합니다.

| 폴더 | 자율 실습 | 확인할 요청 |
| --- | --- | --- |
| 01-password | password 검사 미들웨어 | `PATCH /me?password=1234` → 400, `?password=123456` → 200 |
| 02-posts | 게시글 작성 API | `POST /posts` (JSON title, content) → 201 |
| 03-reviews | 상품 리뷰 조회 API | `GET /products/1/reviews` → 200, `/products/9/reviews` → 404 |
| 04-user-route | 사용자 라우트 묶기 | `GET /users`, `POST /users` → 200 |
| 05-admin-router | 관리자 전용 라우터 | 헤더 없이 `GET /users` → 401, `Authorization: s3cret` → 200 |
| 06-photos | 사진 업로드 라우트 | `POST /photos` (multipart, 필드 image) → 200, 파일 없이 → 400 (uploads/ 폴더 필요) |
