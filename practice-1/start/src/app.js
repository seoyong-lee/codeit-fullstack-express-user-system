import express from 'express';

const app = express();
app.use(express.json());

const users = [
  { id: 1, name: '김철수', age: 25 },
  { id: 2, name: '이영희', age: 28 },
  { id: 3, name: '박민수', age: 22 },
];

// 문제 1: minAge가 있으면 그 나이 이상, 없으면 전체. 숫자가 아니면 400
app.get('/users', (req, res) => {});
// 문제 2: id가 일치하는 사용자. 없으면 404
app.get('/users/:id', (req, res) => {});
// 문제 3: name, age로 추가 후 201. 잘못되면 400
app.post('/users', (req, res) => {});
// 문제 4: name, age만 수정해 응답. 없으면 404
app.patch('/users/:id', (req, res) => {});

app.listen(3000, () => console.log('서버 실행 중'));
