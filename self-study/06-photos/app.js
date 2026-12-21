// 자율 실습 · 사진 업로드 라우트 (챕터 4 레슨 3)
// POST /photos, 필드 image 하나, { path: '/profile/...' } 응답
import express from 'express';
import multer from 'multer';

const app = express();
const upload = multer({ dest: 'uploads/' });

app.post('/photos', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: '파일이 없습니다.' });
  }
  res.json({ path: `/profile/${req.file.filename}` });
});

// 업로드한 파일을 /profile 경로로 제공합니다
app.use('/profile', express.static('uploads'));

app.listen(3000, () => console.log('서버 실행 중'));
