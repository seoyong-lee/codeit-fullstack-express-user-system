import express from 'express';

const productRouter = express.Router();
const products = [
  { id: 1, name: '노트북', price: 1200000 },
  { id: 2, name: '스마트폰', price: 800000 },
];

// '/products'는 app.js에서 붙이므로 뒷부분만 씁니다
productRouter.get('/', (req, res) => {
  res.json(products);
});
productRouter.get('/:id', (req, res) => { // /products/:id
  const product = products.find((product) => product.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: '상품을 찾을 수 없습니다.' });
  res.json(product);
});

export default productRouter;
