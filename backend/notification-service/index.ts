import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4006;

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.json({ service: 'notification-service', status: 'HEALTHY', timestamp: new Date().toISOString() });
});

// Dispatch Webhook / Push / SMS
app.post('/api/notifications/dispatch', (req: Request, res: Response) => {
  const { channel, target, payload } = req.body;

  res.json({
    notificationId: `NOTIF-${Date.now()}`,
    channel: channel || 'WEBHOOK',
    target: target || 'https://webhook.site/test',
    status: 'QUEUED_FOR_EDGE_DELIVERY',
    deliveredAt: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`[Double11 Notification Service] running on port ${PORT}`);
});
