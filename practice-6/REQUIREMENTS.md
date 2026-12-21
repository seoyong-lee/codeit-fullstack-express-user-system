# 수업 실습 #6 — 브라우저 이미지 업로드

서버(`src/app.js`, `src/upload.js`)는 완성되어 있습니다. `public/index.html`의 TODO 세 곳을 채웁니다.

## 준비
```bash
mkdir public uploads
echo "uploads/" >> .gitignore
npm run dev    # http://localhost:3000 접속
```

## 할 일
1. TODO 1: `new FormData()`를 만들고 `append('attachment', file)`
2. TODO 2: `fetch('/files', { method: 'POST', body: formData })` (Content-Type 헤더는 적지 않습니다)
3. TODO 3: `response.ok`가 false면 `업로드에 실패했습니다.` 알림, true면 응답의 path로 img를 만들어 `#result`에 넣습니다.

## 완료 조건
- 이미지를 고르고 업로드하면 아래에 이미지가 보입니다.
- 파일을 고르지 않으면 `파일을 선택해 주세요.` 알림이 뜹니다.
- 텍스트 파일을 고르면 서버가 400을 보내고 `업로드에 실패했습니다.` 알림이 뜹니다.
- 터미널에 `저장: 원본이름 → 새이름.png` 로그가 찍힙니다.

## 서버 검증의 범위
upload.js는 크기(5MB), 확장자 목록, mimetype만 확인하는 **기초 검증 예제**입니다.
mimetype과 확장자는 클라이언트가 바꿀 수 있으므로, 공개로 제공하는 서비스라면 파일 내용(시그니처) 검사와 저장소 접근 권한 설정까지 추가합니다.
