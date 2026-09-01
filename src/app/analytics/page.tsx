'use client';

import React from 'react';
import { useGlobalStore } from '@/store/globalStore';
import { formatCurrency, formatCompactNumber } from '@/lib/utils';
import GeoSalesHeatmap from '@/components/heatmaps/GeoSalesHeatmap';
import CategoryDonutChart from '@/components/charts/CategoryDonutChart';
import LatencyBarChart from '@/components/charts/LatencyBarChart';
import StreamMetricChart from '@/components/charts/StreamMetricChart';
import {
  BarChart3,
  TrendingUp,
  Globe2,
  Zap,
  Filter,
  Users,
  CreditCard,
  ShoppingCart,
  CheckCircle2,
  Layers
} from 'lucide-react';

const FUNNEL_STEPS = [
  { step: 'Global Edge Impressions', count: '148,200,000', dropoff: '100%' },
  { step: 'Product Showcase Clicks', count: '64,800,000', dropoff: '43.7%' },
  { step: 'Add to Cart / Flash Hold', count: '28,400,000', dropoff: '19.1%' },
  { step: 'Lightning Checkout Initiated', count: '16,200,000', dropoff: '10.9%' },
  { step: 'Payment Gateway Authorized', count: '14,840,000', dropoff: '10.0%' },
];

export default function AnalyticsPage() {
  const { metrics, currency } = useGlobalStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-400 font-mono text-[10px] font-bold">
              BIG DATA & STREAM PROCESSING
            </span>
            <span className="text-xs font-mono text-gray-400">DOUBLE 11 BUSINESS INTELLIGENCE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
            Global Analytics & Performance
          </h1>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>ClickHouse & Kafka Pipeline Synchronized</span>
        </div>
      </div>

      {/* Top 4 Performance Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-1">
          <span className="text-xs font-mono text-gray-400">TOTAL CUMULATIVE GMV</span>
          <div className="text-2xl font-black text-white font-display text-glow-red">
            {formatCurrency(metrics.gmvTotal, currency)}
          </div>
          <span className="text-xs font-mono text-emerald-400">+25.8% YoY</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-1">
          <span className="text-xs font-mono text-gray-400">ACTIVE GLOBAL SHOPPERS</span>
          <div className="text-2xl font-black text-cyber-cyan font-display">
            {formatCompactNumber(metrics.activeShoppersOnline)}
          </div>
          <span className="text-xs font-mono text-gray-400">Across 160+ Countries</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-1">
          <span className="text-xs font-mono text-gray-400">EDGE CACHE HIT RATIO</span>
          <div className="text-2xl font-black text-emerald-400 font-display">
            {metrics.globalEdgeCacheHitRate}%
          </div>
          <span className="text-xs font-mono text-emerald-400">Cloudflare Anycast</span>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-1">
          <span className="text-xs font-mono text-gray-400">PAYMENT SUCCESS RATE</span>
          <div className="text-2xl font-black text-cyber-gold font-display">
            {metrics.paymentGatewaySuccessRate}%
          </div>
          <span className="text-xs font-mono text-gray-400">Zero Payment Timeout</span>
        </div>
      </div>

      {/* Checkout Conversion Funnel */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white font-display">Double 11 Conversion Funnel</h3>
            <p className="text-xs font-mono text-gray-400">Real-time shopper conversion drop-off analysis</p>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-400 font-bold">
            10.0% END-TO-END CONVERSION
          </span>
        </div>

        <div className="space-y-3 pt-2">
          {FUNNEL_STEPS.map((step, idx) => {
            const width = 100 - idx * 18;
            return (
              <div key={step.step} className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white font-bold">{step.step}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400">{step.count}</span>
                    <span className="text-cyber-cyan font-bold">{step.dropoff}</span>
                  </div>
                </div>
                <div className="w-full bg-surface-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${width}%` }}
                    className="h-full bg-gradient-to-r from-cyber-red via-cyber-gold to-cyber-cyan rounded-full"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GeoSalesHeatmap />
        <CategoryDonutChart />
      </div>

      {/* Latency & Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LatencyBarChart />
        <StreamMetricChart
          title="PAYMENT GATEWAY TPS CONCURRENCY"
          color="#00FF9D"
          gradientId="paymentGrad"
          baseValue={8.4}
          unit="k TPS"
        />
      </div>
    </div>
  );
}
