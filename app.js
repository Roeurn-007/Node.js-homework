import express from 'express';
import productRouter from './Routers/product.router.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/products', productRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Server is running' });
});

export default app;