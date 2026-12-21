// 강사 시연 #5 · 분리 전: 한 파일에 모든 코드
import express from 'express';

const app = express();
app.use(express.json());

const users = [
  { id: 1, name: '김철수', email: 'kim@example.com' },
  { id: 2, name: '이영희', email: 'lee@example.com' },
];
const products = [
  { id: 1, name: '노트북', price: 1500000 },
  { id: 2, name: '스마트폰', price: 900000 },
];

app.use((req, res, next) => {
  console.log('항상 실행되는 전역 미들웨어 실행');
  next();
});

app.get('/users', (req, res) => res.json(users));
app.get('/users/:id', (req, res) => {
  const user = users.find((user) => user.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
  res.json(user);
});
app.post('/users', (req, res) => {
  const { name, email } = req.body ?? {};
  if (!name || !email) return res.status(400).json({ message: '이름과 이메일은 필수입니다.' });
  const user = { id: users.length + 1, name, email };
  users.push(user);
  res.status(201).json(user);
});

app.get('/products', (req, res) => res.json(products));
app.get('/products/:id', (req, res) => {
  const product = products.find((product) => product.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: '상품을 찾을 수 없습니다.' });
  res.json(product);
});

app.listen(3000, () => console.log('서버 실행 중'));
