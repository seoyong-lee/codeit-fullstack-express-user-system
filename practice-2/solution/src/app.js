import express from 'express';
const app = express();

// 임시 토큰 및 사용자 데이터 (교육용)
const validTokens = {
  token123: { username: 'user1', role: 'user' },
  admin456: { username: 'admin', role: 'admin' },
};
const posts = [
  { id: 1, title: '첫 번째 게시글', author: 'user1' },
  { id: 2, title: '공지사항', author: 'admin' },
];

const logger = (req, res, next) => {
  console.log(`요청 경로: ${req.path}, 시간: ${new Date().toISOString()}`);
  next();
};

// 3단계: 상태 코드를 담은 에러 객체를 만듭니다
const httpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const authentication = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(httpError(401, '인증이 필요합니다.'));
  }
  const token = authHeader.split(' ')[1];
  if (!Object.hasOwn(validTokens, token)) {
    return next(httpError(401, '유효하지 않은 토큰입니다.'));
  }
  req.user = validTokens[token];
  next();
};

// authentication 다음에 실행됩니다
const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return next(httpError(403, '접근 권한이 없습니다.'));
  }
  next();
};

app.use(logger); // 모든 요청에 로깅

app.get('/', (req, res) => {
  res.json({ message: '환영합니다!' });
});
// 인증이 필요한 게시글 목록 조회
app.get('/posts', authentication, (req, res) => {
  res.json({ username: req.user.username, data: posts });
});
// 관리자만 접근 가능한 통계 정보 조회
app.get('/stats', authentication, adminOnly, (req, res) => {
  res.json({ stats: { totalPosts: posts.length } });
});

// 3단계: 공통 에러 핸들러 (모든 라우트 아래)
app.use((err, req, res, next) => {
  console.error(err); // 자세한 내용은 서버 로그에만

  // 응답을 이미 보내기 시작했다면 기본 핸들러에 넘김
  if (res.headersSent) return next(err);

  // 400~599 범위의 정수만 상태 코드로 사용
  const code = err.statusCode ?? err.status;
  const status = Number.isInteger(code) && code >= 400 && code <= 599
    ? code : 500;
  res.status(status).json({
    message: status >= 500
      ? '서버 에러가 발생했습니다.' // 5xx는 내부 정보 숨김
      : err.message,
  });
});

app.listen(3000, () => console.log('서버 실행 중'));
