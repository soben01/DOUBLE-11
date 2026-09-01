import express, { Request, Response } from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = process.env.PORT || 4001;
const JWT_SECRET = process.env.JWT_SECRET || 'double11_ultra_secure_jwt_secret_2026';

app.use(cors());
app.use(express.json());

interface UserPayload {
  id: string;
  name: string;
  role: string;
  email: string;
}

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ service: 'auth-service', status: 'HEALTHY', timestamp: new Date().toISOString() });
});

// Issue Double 11 JWT Token for Persona
app.post('/api/auth/token', (req: Request, res: Response) => {
  const { personaId, role, name, email } = req.body;

  if (!personaId || !role) {
    return res.status(400).json({ error: 'Missing personaId or role' });
  }

  const payload: UserPayload = {
    id: personaId,
    name: name || 'Double 11 User',
    role,
    email: email || `${personaId}@double11.internal`
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });

  return res.json({
    token,
    user: payload,
    expiresIn: '24h',
    edgeZone: 'Cloudflare Zero Trust'
  });
});

// Verify Token
app.get('/api/auth/verify', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return res.json({ valid: true, user: decoded });
  } catch (err) {
    return res.status(401).json({ valid: false, error: 'Token expired or invalid' });
  }
});

app.listen(PORT, () => {
  console.log(`[Double11 Auth Service] running on port ${PORT}`);
});
