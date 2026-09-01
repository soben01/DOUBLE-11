import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4004;

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.json({ service: 'tracking-service', status: 'HEALTHY', timestamp: new Date().toISOString() });
});

// Server-Sent Events (SSE) live telemetry stream
app.get('/api/tracking/stream/:trackingNumber', (req: Request, res: Response) => {
  const { trackingNumber } = req.params;

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    const data = JSON.stringify({
      trackingNumber,
      timestamp: new Date().toISOString(),
      temperature: +(20 + Math.random() * 2).toFixed(1),
      humidity: Math.floor(40 + Math.random() * 10),
      speedKmh: Math.floor(880 + Math.random() * 20),
      battery: 98,
      status: 'IN_FLIGHT_CRUISING'
    });
    res.write(`data: ${data}\n\n`);
  }, 3000);

  req.on('close', () => {
    clearInterval(interval);
    res.end();
  });
});

app.listen(PORT, () => {
  console.log(`[Double11 Tracking Telemetry Service] running on port ${PORT}`);
});
