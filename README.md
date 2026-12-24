# Express 핵심 기능 · 실습 파일

코드잇 스프린트 풀스택 17기 「Express 핵심 기능」 수업의 실습 파일입니다.
Express 5.3.0, multer 2.5.0, nodemon 3.1.14 기준입니다.

## 준비

```bash
npm ci        # package-lock.json에 적힌 버전 그대로 설치
npm run dev   # src/app.js 실행 → GET http://localhost:3000 이 200이면 준비 완료
```

Node.js는 지원 중인 LTS 버전을 권장합니다. 요청은 VS Code의 REST Client 확장으로 `.http` 파일에서 보냅니다.

## 폴더 구조

```
src/app.js                 프로젝트 초기 코드
http/app.http              서버 실행 확인 요청
practice-N/
  REQUIREMENTS.md          요구사항과 완료 조건
  http/*.http              테스트 요청 (실습 #4는 브라우저로 확인)
  start/                   시작 코드. 이 폴더의 파일을 직접 고칩니다
  solution/                정답 코드
self-study/                자율 실습 풀이 (강의 슬라이드 부록 A2~A5)
```

실습별로 폴더를 분리했으므로 이전 실습에서 작성한 코드를 유지할 수 있습니다.

## 실습과 실행 명령

| 실습 | 내용 | 시작 코드 | 정답 코드 |
|---|---|---|---|
| 1 | 사용자 API 구현하기 | `npm run p1` | `npm run p1:solution` |
| 2 | 인증·인가 미들웨어 구현하기 (3단계) | `npm run p2` | `npm run p2:solution` |
| 3 | Express 프로젝트 모듈화하기 | `npm run p3` | `npm run p3:solution` |
| 4 | 이미지 업로드 구현하기 | `npm run p4` | `npm run p4:solution` |

실습 #2는 단계별 체크포인트가 있습니다. `npm run p2:step1`, `npm run p2:step2`로 실행하거나,
해당 폴더의 `src/app.js`를 `start/src/app.js`에 복사해 다음 단계부터 이어서 합니다.

서버는 모두 3000번 포트를 씁니다. 다른 실습으로 넘어갈 때는 실행 중인 서버를 Ctrl+C로 끄고 새 명령을 실행합니다.
