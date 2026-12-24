export default function logger(req, res, next) {
  console.log('요청 로깅 미들웨어 실행');
  next();
}
