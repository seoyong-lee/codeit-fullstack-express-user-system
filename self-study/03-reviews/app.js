// 자율 실습 · 상품 리뷰 조회 API (챕터 2 레슨 5)
// 경로 /products/:id/reviews는 예시로 정한 것입니다.
import express from 'express';

const app = express();

const products = {
  1: {
    name: 'MacBook Pro',
    price: 2500000,
    reviews: [
      { id: 1, user: '민준', rating: 5 },
      { id: 2, user: '서연', rating: 4 },
    ],
  },
  2: { name: 'Logitech MX Keys', price: 139000, reviews: [] },
};

// 상품을 찾아 req에 담기만 합니다
function getProduct(req, res, next) {
  const { id } = req.params;
  if (!Object.hasOwn(products, id)) {
    return res.status(404).json({ message: '존재하지 않는 상품입니다.' });
  }
  req.product = products[id];
  next();
}

// 응답만 합니다
app.get('/products/:id/reviews', getProduct, (req, res) => {
  res.json(req.product.reviews);
});

app.listen(3000, () => console.log('서버 실행 중'));
