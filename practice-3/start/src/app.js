import express from 'express';
const app = express();
app.use(express.json());

const users = [
  { id: 1, name: '김철수', email: 'kim@example.com' },
  { id: 2, name: '이영희', email: 'lee@example.com' },
];
const products = [
  { id: 1, name: '노트북', price: 1200000 },
  { id: 2, name: '스마트폰', price: 800000 },
];

app.use((req, res, next) => {
  console.log('요청 로깅 미들웨어 실행');
  next();
});

app.get('/users', (req, res) => {
  res.json(users);
});
app.get('/users/:id', (req, res) => {
  const user = users.find((user) => user.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
  res.json(user);
});
app.post('/users', (req, res) => {
  const { name, email } = req.body ?? {};
  if (!name || !email) {
    return res.status(400).json({ message: '이름과 이메일은 필수입니다.' });
  }
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.get('/products', (req, res) => {
  res.json(products);
});
app.get('/products/:id', (req, res) => {
  const product = products.find((product) => product.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: '상품을 찾을 수 없습니다.' });
  res.json(product);
});

app.listen(3000, () => console.log('서버 실행 중'));
