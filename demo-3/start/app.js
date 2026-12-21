// 강사 시연 #3 · 인증 미들웨어와 req.user — 시작 코드
import express from 'express';

const app = express();

// 인증 미들웨어: 토큰 검증 및 사용자 인증 수행
const authentication = (req, res, next) => {
  // DB에서 사용자 정보를 불러왔다고 가정
  const userData = { id: 1, username: 'example_user' };
  const isAuthenticated = true; // 인증 성공 가정

  // TODO: 인증에 실패했다면 401과 "인증에 실패했습니다." 메시지 응답
  // TODO: 인증에 성공했다면 req.user에 사용자 정보를 넣고 다음으로 진행
};

// 인증 미들웨어를 통과했다면 req.user 사용 가능
app.get('/me', authentication, (req, res) => {
  res.json(req.user);
});

app.listen(3000, () => console.log('서버 실행 중'));
