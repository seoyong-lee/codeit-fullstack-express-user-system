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

// 인증: 이 요청을 보낸 사용자가 누구인지 확인합니다
const authentication = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: '인증이 필요합니다.' });
  }
  const token = authHeader.split(' ')[1];
  if (!Object.hasOwn(validTokens, token)) {
    return res.status(401).json({ message: '유효하지 않은 토큰입니다.' });
  }
  next();
};

// 인가: authentication 다음에 실행되어 관리자 권한을 확인합니다
const adminOnly = (req, res, next) => {
  const token = req.headers.authorization.split(' ')[1];
  if (validTokens[token].role !== 'admin') {
    return res.status(403).json({ message: '접근 권한이 없습니다.' });
  }
  next();
};

app.use(logger); // 모든 요청에 로깅

app.get('/', (req, res) => {
  res.json({ message: '환영합니다!' });
});

// 인증이 필요한 게시글 목록 조회
app.get('/posts', authentication, (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  const user = validTokens[token];
  res.json({ username: user?.username, data: posts });
});

// 관리자만 접근 가능한 통계 정보 조회
app.get('/stats', authentication, adminOnly, (req, res) => {
  res.json({ stats: { totalPosts: posts.length } });
});

app.listen(3000, () => console.log('서버 실행 중'));
