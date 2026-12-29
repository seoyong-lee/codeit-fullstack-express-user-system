import express from 'express';

const userRouter = express.Router();
const users = [
  { id: 1, name: '김철수', email: 'kim@example.com' },
  { id: 2, name: '이영희', email: 'lee@example.com' },
];

// '/users'는 app.js에서 붙이므로 뒷부분만 씁니다
userRouter.get('/', (req, res) => {
  res.json(users);
});
userRouter.get('/:id', (req, res) => { // /users/:id
  const user = users.find((user) => user.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
  res.json(user);
});
userRouter.post('/', (req, res) => {
  const { name, email } = req.body ?? {};
  if (!name || !email) {
    return res.status(400).json({ message: '이름과 이메일은 필수입니다.' });
  }
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

export default userRouter;
