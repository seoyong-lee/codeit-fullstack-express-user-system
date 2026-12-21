import multer from 'multer';
import path from 'path';
import { randomUUID } from 'crypto';

// 1) 안전한 파일 이름: 사용자가 보낸 이름 대신 새 이름 + 확장자
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${randomUUID()}${ext}`);
  },
});

// 2) 형식 검사: 기초 검증 예제입니다.
//    mimetype과 확장자는 클라이언트가 바꿀 수 있으므로
//    공개 서비스라면 파일 내용(시그니처) 검사도 추가합니다.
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

// 3) 크기 제한: 5MB를 넘으면 MulterError(LIMIT_FILE_SIZE)
export default multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});
