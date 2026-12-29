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

// 1단계 TODO: 경로와 시간을 출력하고 next()
const logger = (req, res, next) => { next(); };
// 1단계 TODO: Bearer 토큰 확인 (없거나 틀리면 401)
const authentication = (req, res, next) => { next(); };
// 1단계 TODO: 관리자 권한 확인 (admin이 아니면 403)
const adminOnly = (req, res, next) => { next(); };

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
