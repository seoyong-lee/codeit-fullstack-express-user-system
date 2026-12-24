// 자율 실습 · 관리자 전용 라우터 (챕터 3 레슨 3)
// Authorization 헤더가 s3cret일 때만 /users 아래 요청을 통과시킵니다.
import express from 'express';

const app = express();
const userRouter = express.Router();

// 라우터 레벨 미들웨어는 라우트보다 위에 둡니다
userRouter.use((req, res, next) => {
  if (req.headers.authorization !== 's3cret') {
    return res.status(401).json({ message: '유효한 인증 정보가 필요합니다.' });
  }
  next();
});

userRouter.route('/')
  .get((req, res) => res.json({ message: '사용자 목록 조회' }))
  .post((req, res) => res.json({ message: '사용자 등록' }));

userRouter.route('/:id')
  .patch((req, res) => res.json({ message: `사용자 ${req.params.id} 수정` }))
  .delete((req, res) => res.json({ message: `사용자 ${req.params.id} 삭제` }));

app.use('/users', userRouter);

app.listen(3000, () => console.log('서버 실행 중'));
