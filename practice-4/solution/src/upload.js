import multer from 'multer';
import path from 'path';
import { randomUUID } from 'crypto';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    // 원본의 확장자만 가져와 새 이름 뒤에 붙입니다
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${randomUUID()}${ext}`);
  },
});

const IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.gif', '.webp'];

function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();
  const isImage = file.mimetype.startsWith('image/');
  if (!isImage || !IMAGE_EXTS.includes(ext)) {
    const error = new Error('이미지 파일만 올릴 수 있습니다.');
    error.statusCode = 400;
    return cb(error);
  }
  cb(null, true);
}

export default multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});
