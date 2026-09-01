# Double 11 - Cloudflare Custom Domain Hosting & Edge Deployment Guide

This comprehensive guide covers deploying the **DOUBLE 11** ecosystem to **Cloudflare Pages**, configuring Edge Workers, setting up Custom Domain DNS routing, and establishing SSL/TLS security.

---

## 1. Cloudflare Architecture Overview

```
[ Client Browser ]
        │
        ▼ (Anycast DNS / DDoS Shield)
[ Cloudflare Global Edge Network (280+ PoPs) ]
  ├── Cloudflare Pages (Next.js App Router Static / Edge Assets)
  ├── Cloudflare Turnstile (Bot & Scalper Defense)
  ├── Cloudflare Workers (Telemetry & Flash Sale Concurrency Token Bucket)
  └── Cloudflare D1 / KV (Distributed Locks & Edge Cache)
```

---

## 2. Cloudflare Pages Deployment (Step-by-Step)

### Option A: Automated Git Integration (Recommended)
1. Push your repository to GitHub (`soben01/DOUBLE-11`).
2. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. Select the `DOUBLE-11` repository.
4. Set Build Settings:
   - **Framework preset**: `Next.js`
   - **Build command**: `npx @cloudflare/next-on-pages`
   - **Build output directory**: `.vercel/output/static`
   - **Root directory**: `/`
5. Set Environment Variables:
   - `NODE_VERSION`: `20`
   - `ENVIRONMENT`: `production`
   - `NEXT_PUBLIC_APP_NAME`: `DOUBLE 11 Global Hub`
6. Click **Save and Deploy**.

### Option B: Cloudflare Wrangler CLI Deployment
You can build and deploy directly from your command line using `wrangler`:

```bash
# 1. Install Wrangler & Build Adapter
npm install -g wrangler

# 2. Build for Cloudflare Pages
npx @cloudflare/next-on-pages

# 3. Deploy Output to Cloudflare Pages
npx wrangler pages deploy .vercel/output/static --project-name=double11-portal
```

---

## 3. Custom Domain Setup on Cloudflare

To point your custom domain (e.g. `double11.global` or `shop.yourbrand.com`) to the Cloudflare deployment:

### Step 1: Add Custom Domain in Cloudflare Pages
1. In Cloudflare Dashboard, go to **Workers & Pages** → `double11-portal` → **Custom domains**.
2. Click **Set up a custom domain**.
3. Enter your domain: `double11.global` (or subdomain `shop.double11.global`).
4. Click **Continue**.

### Step 2: DNS Records Configuration
If your domain's DNS is managed by Cloudflare:
Cloudflare will automatically configure the CNAME records for you.

If your DNS is managed externally (e.g., GoDaddy, Namecheap, Route53), add these records in your DNS provider:

| Type | Name / Host | Target / Value | Proxy Status |
| :--- | :--- | :--- | :--- |
| **CNAME** | `@` (root apex) | `double11-portal.pages.dev` | **Proxied (Orange Cloud)** |
| **CNAME** | `www` | `double11-portal.pages.dev` | **Proxied (Orange Cloud)** |
| **CNAME** | `api` (optional) | `double11-tracking-api.workers.dev` | **Proxied (Orange Cloud)** |

---

## 4. Edge Security & Performance Settings

### 1. SSL/TLS Encryption Mode
1. In Cloudflare Dashboard, go to **SSL/TLS** → **Overview**.
2. Select **Full (Strict)** to enforce end-to-end cryptographic encryption with TLS 1.3.

### 2. Edge Caching & Cache-Control
The `public/_headers` file contains tuned headers:
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
```

### 3. Cloudflare Turnstile Bot Protection
1. Go to **Turnstile** → **Add Site**.
2. Set domain to your custom domain.
3. Obtain `Site Key` and `Secret Key` and add them to your environment secrets.

---

## 5. GitHub Actions Automated CI/CD (`.github/workflows/deploy-cloudflare.yml`)

Every git push to `main` will automatically build and publish to Cloudflare:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install --legacy-peer-deps
      - run: npx @cloudflare/next-on-pages
      - uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: double11-portal
          directory: .vercel/output/static
```
