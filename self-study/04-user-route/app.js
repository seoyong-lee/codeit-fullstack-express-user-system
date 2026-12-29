// 자율 실습 · 사용자 라우트 그룹화 (챕터 3 레슨 1)
import express from 'express';

const app = express();

app.route('/users')
  .get((req, res) => {
    res.json({ message: '사용자 목록 조회' });
  })
  .post((req, res) => {
    res.json({ message: '사용자 등록' });
  });

app.listen(3000, () => console.log('서버 실행 중'));
