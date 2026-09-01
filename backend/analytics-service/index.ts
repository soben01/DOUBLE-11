import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4005;

app.use(cors());
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.json({ service: 'analytics-service', status: 'HEALTHY', timestamp: new Date().toISOString() });
});

// Aggregate KPI metrics
app.get('/api/analytics/snapshot', (req: Request, res: Response) => {
  res.json({
    gmvTotal: 11849204890,
    activeShoppers: 4850200,
    peakOps: 12480,
    edgeCacheHitRate: 99.42,
    topRegion: 'East Asia',
    anomalyDetection: 'ZERO_ANOMALIES'
  });
});

app.listen(PORT, () => {
  console.log(`[Double11 Analytics Service] running on port ${PORT}`);
});
