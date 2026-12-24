import express from 'express';
import logger from './middlewares/logger.js';
import userRouter from './routes/user.js';
import productRouter from './routes/product.js';

const app = express();
app.use(express.json());
app.use(logger);
app.use('/users', userRouter);
app.use('/products', productRouter);

app.listen(3000, () => console.log('서버 실행 중'));
