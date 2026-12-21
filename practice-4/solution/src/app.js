import express from 'express';

const app = express();

const authentication = (req, res, next) => {
  const isAuthenticated = false; // 인증 실패 가정 (true로 바꾸면 정상 흐름)

  if (!isAuthenticated) {
    const error = new Error('인증에 실패했습니다.');
    error.statusCode = 401;
    return next(error); // 또는 throw error;
  }

  req.user = { id: 1, username: 'example_user' };
  next();
};

app.get('/me', authentication, (req, res) => {
  res.json(req.user);
});

// 공통 에러 핸들러: 모든 라우트 아래
app.use((err, req, res, next) => {
  console.error(err); // 자세한 내용은 서버 로그에만
  if (res.headersSent) return next(err);

  const code = err.statusCode ?? err.status;
  const status = Number.isInteger(code) && code >= 400 && code <= 599 ? code : 500;
  res.status(status).json({
    message: status >= 500 ? '서버 오류가 발생했습니다.' : err.message,
  });
});

app.listen(3000, () => console.log('서버가 3000번 포트에서 실행 중입니다.'));
