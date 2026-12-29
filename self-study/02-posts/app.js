// 자율 실습 · 게시글 작성 API (챕터 2 레슨 7)
import express from 'express';

const app = express();
app.use(express.json()); // 본문을 읽는 라우트보다 위에 등록합니다

app.post('/posts', (req, res) => {
  const { title, content } = req.body ?? {};
  res.status(201).json({ title, content });
});

app.listen(3000, () => console.log('서버 실행 중'));
