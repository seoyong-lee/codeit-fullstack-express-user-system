# 7. Express 핵심 기능 — 수업 실습 파일

수업 실습 #1 · #2 · #4 · #6의 시작 코드, 정답 코드, 테스트 요청 파일과 강사 시연 #3 · #5, 자율 실습 풀이입니다. 수업 장표에는 풀이 코드를 싣지 않으므로 풀이는 이 저장소에서 확인합니다.
모든 코드는 Node.js 22, express 5.3.0, multer 2.5.0, nodemon 3.1.14에서 실행해 확인했습니다. Node.js는 18 이상이 필요하고, 지원 중인 LTS 버전(예: 24)을 권장합니다.

## 준비 (실습 #0에서 한 번)

```bash
mkdir topic-express-essential && cd topic-express-essential
# 이 폴더의 package.json과 package-lock.json을 복사한 뒤
npm ci          # lock 파일의 버전 그대로 설치합니다
```

## 실습마다

1. `practice-N/start/` 안의 파일을 프로젝트에 같은 경로로 복사합니다. `src/app.js`는 **통째로 교체**합니다.
2. `practice-N/http/`의 `.http` 파일을 프로젝트의 `http/` 폴더에 복사합니다.
3. `npm run dev`로 서버를 실행하고 `REQUIREMENTS.md`대로 구현합니다.
4. 풀이는 `practice-N/solution/`에 있습니다.

| 실습 | 주제 | 교체할 파일 |
| --- | --- | --- |
| #1 | 사용자 API | src/app.js |
| #2 | 미들웨어 체인 | src/app.js |
| #4 | 에러 핸들러로 리팩터링 | src/app.js |
| #6 | 브라우저 이미지 업로드 | src/app.js, src/upload.js, public/index.html (uploads/ 폴더도 만듭니다) |

이전 실습 코드가 필요하면 교체하기 전에 다른 이름으로 복사해 둡니다.

## 장표와 폴더

| 장표 | 폴더 |
| --- | --- |
| 7~8 수업 실습 #0 | 이 README의 준비 단계 |
| 16~17 수업 실습 #1 | practice-1 |
| 24~25 수업 실습 #2 | practice-2 |
| 28 강사 시연 #3 | demo-3 (start · solution) |
| 32~33 수업 실습 #4 | practice-4 |
| 48 강사 시연 #5 | demo-5 (before · after) |
| 60~61 수업 실습 #6 | practice-6 |
| 부록 A2·A3 자율 실습 | self-study |
