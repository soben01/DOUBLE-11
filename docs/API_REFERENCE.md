# Double 11 - REST & OpenAPI Specification

## Base URL
- Production Edge: `https://api.double11.internal`
- Cloudflare Pages: `https://double11-portal.pages.dev`

---

## Endpoints

### 1. Authentication
- `POST /api/auth/token`: Issue signed JWT token for persona credentials.
- `GET /api/auth/verify`: Verify token signature and RBAC permissions.

### 2. E-Commerce & Flash Sales
- `GET /api/products`: Retrieve product catalog with real-time stock levels.
- `POST /api/orders/flash-lock`: Atomically lock inventory for 5 minutes during flash deals.
- `POST /api/orders/checkout`: Finalize payment and generate tracking number.

### 3. Logistics & Hubs
- `GET /api/logistics/hubs`: Get capacity utilization and throughput for all 6 global hubs.
- `POST /api/logistics/dispatch-route`: Calculate optimal transit route between origin spoke and delivery city.

### 4. Telemetry & Tracking
- `GET /api/v1/tracking/{trackingNumber}`: Fetch current GPS position, sensor readings, and milestone timeline.
- `GET /api/tracking/stream/{trackingNumber}`: Subscribe to Server-Sent Events (SSE) live telemetry stream.

### 5. Analytics & BI
- `GET /api/analytics/snapshot`: Fetch aggregated GMV, orders per second, and active shopper counts.
