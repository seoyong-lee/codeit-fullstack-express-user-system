import express from 'express';

const app = express();

const authentication = (req, res, next) => {
  const isAuthenticated = false; // 인증 실패 가정 (true로 바꾸면 정상 흐름)

  if (!isAuthenticated) {
    // TODO: 직접 응답하지 말고 에러 핸들러로 넘깁니다
    res.status(401).json({ message: '인증에 실패했습니다.' });
    return;
  }

  req.user = { id: 1, username: 'example_user' };
  next();
};

app.get('/me', authentication, (req, res) => {
  res.json(req.user);
});

// TODO: 에러 핸들러를 추가합니다

app.listen(3000, () => console.log('서버가 3000번 포트에서 실행 중입니다.'));
