// 자율 실습 · 사용자 라우트 묶기 (챕터 3 레슨 1)
import express from 'express';

const app = express();

app.route('/users')
  .get((req, res) => {
    res.json({ message: 'User 목록 보기' });
  })
  .post((req, res) => {
    res.json({ message: 'User 추가하기' });
  });

app.listen(3000, () => console.log('서버 실행 중'));
