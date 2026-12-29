import express from 'express';
import multer from 'multer';
import upload from './upload.js'; // 업로드 설정 (이름 · 크기 · 형식)

const app = express();
app.use(express.static('public'));            // index.html
app.use('/files', express.static('uploads')); // 업로드한 파일

app.post('/files', upload.single('attachment'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: '파일이 없습니다.' });
  console.log(`저장: ${req.file.originalname} → ${req.file.filename}`);
  res.json({ path: `/files/${req.file.filename}` });
});

// 크기 초과(MulterError)와 형식 에러(statusCode 400)는 400
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err.statusCode === 400) {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: '서버 에러가 발생했습니다.' });
});

app.listen(3000, () => console.log('서버 실행 중'));
