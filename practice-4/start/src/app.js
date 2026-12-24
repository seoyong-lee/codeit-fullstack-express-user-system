import express from 'express';
import multer from 'multer';
import upload from './upload.js'; // 업로드 설정 (이름 · 크기 · 형식)

const app = express();
app.use(express.static('public'));            // index.html
app.use('/files', express.static('uploads')); // 업로드한 파일

// 서버 TODO: POST /files 라우트를 완성합니다
//  1) 라우트 핸들러보다 먼저 upload.single('attachment')를 등록합니다
//  2) 업로드된 파일이 없으면 400으로 응답합니다 { message: '파일이 없습니다.' }
//  3) 있으면 { path: `/files/${req.file.filename}` }을 응답합니다
app.post('/files', (req, res) => {});

// 크기 초과(MulterError)와 형식 에러(statusCode 400)는 400
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err.statusCode === 400) {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: '서버 에러가 발생했습니다.' });
});

app.listen(3000, () => console.log('서버 실행 중'));
