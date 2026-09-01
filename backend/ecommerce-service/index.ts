import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4002;

app.use(cors());
app.use(express.json());

// In-memory stock store simulating Redis cluster
const stockState: Record<string, number> = {
  'prod-d11-01': 42,
  'prod-d11-02': 128,
  'prod-d11-03': 19,
  'prod-d11-04': 64,
  'prod-d11-05': 210,
  'prod-d11-06': 15
};

app.get('/health', (req: Request, res: Response) => {
  res.json({ service: 'ecommerce-service', status: 'HEALTHY', timestamp: new Date().toISOString() });
});

// Flash Sale Lock Token Bucket
app.post('/api/orders/flash-lock', (req: Request, res: Response) => {
  const { productId, quantity = 1, userId } = req.body;

  if (!productId || !stockState[productId]) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const currentStock = stockState[productId];
  if (currentStock < quantity) {
    return res.status(409).json({ error: 'FLASH_STOCK_EXHAUSTED', remainingStock: currentStock });
  }

  // Atomically decrement
  stockState[productId] -= quantity;
  const lockToken = `lock_d11_${Math.random().toString(36).substring(2, 10)}`;

  return res.json({
    success: true,
    lockToken,
    expiresInSeconds: 300,
    productId,
    allocatedQuantity: quantity,
    remainingStock: stockState[productId]
  });
});

app.listen(PORT, () => {
  console.log(`[Double11 E-Commerce Service] running on port ${PORT}`);
});
