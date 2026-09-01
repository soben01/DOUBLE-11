# DOUBLE 11 - Monorepo & System Architecture

## Architecture Overview

```
DOUBLE11/
├── apps/                    # Micro-frontend and specialized application shells
│   ├── portal-web/          # Next.js 14 App Router portal
│   ├── ecommerce/           # E-Commerce storefront package
│   ├── logistics/           # Logistics terminal interface
│   ├── tracking-api/        # Cloudflare Edge Worker API
│   ├── admin-dashboard/     # Super-admin management console
│   └── mobile-app/          # Mobile PWA client shell
│
├── backend/                 # Microservice layer
│   ├── auth-service/        # JWT, RBAC & Cloudflare Access
│   ├── ecommerce-service/   # Catalog & flash sale token buckets
│   ├── logistics-service/   # Route optimization & AGV queues
│   ├── tracking-service/    # IoT cargo sensor SSE streams
│   ├── analytics-service/   # Big data aggregations & ClickHouse
│   └── notification-service/# Webhook & SMS queues
│
├── database/                # Database layer
│   ├── schema.sql           # PostgreSQL 16+ DDL & PostGIS
│   └── migrations/          # Versioned incremental migrations
│
├── infrastructure/          # Containerization & Orchestration
│   ├── docker/              # Docker Compose & multi-stage Dockerfiles
│   ├── kubernetes/          # Helm/K8s manifests (Deployments, HPA, Ingress)
│   └── nginx/               # Reverse proxy & rate limiter
│
├── packages/                # Shared Monorepo libraries
│   ├── ui-kit/              # Cyber design system & charts
│   ├── api-sdk/             # TypeScript client SDK
│   ├── analytics-sdk/       # Telemetry tracking library
│   └── shared-types/        # Canonical TypeScript definitions
│
├── docs/                    # Architecture, API & Cloudflare guides
│
└── src/                     # Next.js App Router root implementation
```

## Data Flow & Event Pipeline
1. **Edge Request**: Cloudflare Anycast resolves user requests to the nearest edge PoP (<15ms latency).
2. **Flash Sale Locks**: High-concurrency flash sale inventory claims are locked atomically via Redis token bucket patterns.
3. **Logistics Dispatch**: Upon payment settlement, orders enter the automated AGV picking queue and are assigned optimal flight/rail corridors across 6 global mega hubs.
4. **Real-Time Telemetry**: Cargo pods transmit temperature, humidity, GPS waypoints, and G-force measurements to tracking-service endpoints.
