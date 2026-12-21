export default function logger(req, res, next) {
  console.log('항상 실행되는 전역 미들웨어 실행');
  next();
}
