// 강사 시연 #3 · 인증 미들웨어와 req.user — 완성 코드 (수업 실습 #4의 시작점)
import express from 'express';

const app = express();

const authentication = (req, res, next) => {
  const userData = { id: 1, username: 'example_user' };
  const isAuthenticated = true; // false로 바꿔 실패 응답을 확인합니다

  if (!isAuthenticated) {
    return res.status(401).json({ message: '인증에 실패했습니다.' });
  }
  req.user = userData;
  next();
};

app.get('/me', authentication, (req, res) => {
  res.json(req.user);
});

app.listen(3000, () => console.log('서버 실행 중'));
