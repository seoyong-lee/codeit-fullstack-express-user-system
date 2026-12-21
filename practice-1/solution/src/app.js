import express from 'express';

const app = express();
app.use(express.json());

const users = [
  { id: 1, name: '김철수', age: 25 },
  { id: 2, name: '이영희', age: 28 },
  { id: 3, name: '박민수', age: 22 },
];

const isValidAge = (age) => Number.isInteger(age) && age >= 0;
const findUser = (id) => users.find((user) => user.id === Number(id));

// 문제 1
app.get('/users', (req, res) => {
  const { minAge } = req.query;
  if (minAge === undefined) {
    return res.json(users);
  }
  const min = Number(minAge);
  if (!Number.isFinite(min) || min < 0) {
    return res.status(400).json({ message: 'minAge는 0 이상의 숫자여야 합니다.' });
  }
  res.json(users.filter((user) => user.age >= min));
});

// 문제 2
app.get('/users/:id', (req, res) => {
  const user = findUser(req.params.id);
  if (!user) {
    return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
  }
  res.json(user);
});

// 문제 3
app.post('/users', (req, res) => {
  const { name, age } = req.body ?? {};
  if (!name || !isValidAge(age)) {
    return res.status(400).json({ message: 'name과 0 이상의 정수 age가 필요합니다.' });
  }
  const newUser = { id: users.length + 1, name, age };
  users.push(newUser);
  res.status(201).json(newUser);
});

// 문제 4
app.patch('/users/:id', (req, res) => {
  const user = findUser(req.params.id);
  if (!user) {
    return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
  }
  const { name, age } = req.body ?? {};
  if (age !== undefined && !isValidAge(age)) {
    return res.status(400).json({ message: 'age는 0 이상의 정수여야 합니다.' });
  }
  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;
  res.json(user);
});

app.listen(3000, () => console.log('서버 실행 중'));
