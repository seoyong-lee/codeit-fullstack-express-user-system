// 자율 실습 · password 검사 미들웨어 (챕터 2 레슨 4)
// PATCH /me?password=... 에서 password가 6자 미만이면 400
import express from 'express';

const app = express();

function validatePassword(req, res, next) {
  const { password } = req.query;
  // 없거나(undefined) 배열이면 먼저 막습니다
  if (typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ message: '비밀번호는 6자 이상이어야 합니다.' });
  }
  next();
}

app.patch('/me', validatePassword, (req, res) => {
  res.json({ message: '사용자 정보가 수정되었습니다.' });
});

app.listen(3000, () => console.log('서버 실행 중'));
