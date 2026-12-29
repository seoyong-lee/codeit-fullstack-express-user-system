# 수업 실습 #4 — 이미지 업로드 구현하기

브라우저에서 이미지를 업로드하고 응답의 경로로 화면에 표시합니다. 서버 라우트 하나와 브라우저 코드를 채웁니다.

## 실행

```bash
npm run p4            # 시작 코드 → http://localhost:3000
npm run p4:solution   # 정답 코드
```

업로드한 파일은 `practice-4/start/uploads/`에 저장됩니다.

## 1단계 · 서버 (`start/src/app.js`)

`POST /files` 라우트를 완성합니다. 업로드 설정(`src/upload.js`)과 에러 핸들러는 완성되어 있습니다.

- 라우트 핸들러보다 먼저 `upload.single('attachment')`를 등록합니다.
- 업로드된 파일이 없으면 400 `{ "message": "파일이 없습니다." }`로 응답합니다.
- 있으면 `{ "path": "/files/저장된 파일 이름" }`을 응답합니다.

## 2단계 · 브라우저 (`start/public/index.html`)

`uploadFile` 함수의 TODO 세 곳을 구현합니다.

- TODO 1: `FormData`를 만들고 필드 이름 `attachment`로 파일을 넣습니다.
- TODO 2: `fetch`로 `POST /files`에 보냅니다. Content-Type 헤더는 적지 않습니다.
- TODO 3: `response.ok`가 false면 `업로드에 실패했습니다.` 알림을 표시하고, true면 응답의 `path`로 `img` 요소를 만들어 `#result`에 표시합니다.

## 완료 조건

- 이미지를 고르고 업로드하면 아래에 이미지가 보입니다.
- 파일을 고르지 않으면 `파일을 선택해 주세요.` 알림이 뜹니다.
- 텍스트 파일을 고르면 `업로드에 실패했습니다.` 알림이 뜹니다.
- `uploads/`에 확장자가 붙은 파일이 생깁니다.

## 도전 과제

`POST /files` 라우트를 `src/routes/file.js`의 라우터로 옮기고 `app.use('/files', fileRouter)`로 연결합니다.
