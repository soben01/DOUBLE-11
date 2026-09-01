'use client';

import React from 'react';
import { useGlobalStore } from '@/store/globalStore';
import { formatCurrency, formatCompactNumber } from '@/lib/utils';
import StreamMetricChart from '@/components/charts/StreamMetricChart';
import CategoryDonutChart from '@/components/charts/CategoryDonutChart';
import LatencyBarChart from '@/components/charts/LatencyBarChart';
import GeoSalesHeatmap from '@/components/heatmaps/GeoSalesHeatmap';
import {
  Flame,
  Activity,
  Zap,
  Truck,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Server,
  Globe
} from 'lucide-react';

export default function DashboardPage() {
  const { metrics, currency, recentOrders, hubs, alerts } = useGlobalStore();

  const totalInbound = hubs.reduce((sum, h) => sum + h.inboundPerHour, 0);
  const totalOutbound = hubs.reduce((sum, h) => sum + h.outboundPerHour, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyber-red/20 border border-cyber-red/40 text-cyber-red font-mono text-[10px] font-bold">
              DOUBLE 11 MISSION CONTROL
            </span>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              LIVE TELEMETRY STREAM
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
            Global Command Center
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-surface-50 border border-white/10 flex items-center gap-2 font-mono text-xs">
            <Server className="w-4 h-4 text-cyber-cyan" />
            <span className="text-gray-400">CLUSTER STATUS:</span>
            <span className="text-emerald-400 font-bold">99.999% HEALTHY</span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total GMV */}
        <div className="glass-panel p-5 rounded-2xl border border-cyber-red/30 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-cyber-red/20">
            <Flame className="w-12 h-12" />
          </div>
          <span className="text-xs font-mono text-gray-400 uppercase">Live Festival GMV</span>
          <div className="text-2xl sm:text-3xl font-black text-white font-display text-glow-red">
            {formatCurrency(metrics.gmvTotal, currency)}
          </div>
          <div className="flex items-center gap-1 text-xs font-mono text-emerald-400">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+24.8% vs 2025 Double 11</span>
          </div>
        </div>

        {/* Orders Per Second */}
        <div className="glass-panel p-5 rounded-2xl border border-cyber-cyan/30 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-cyber-cyan/20">
            <Zap className="w-12 h-12" />
          </div>
          <span className="text-xs font-mono text-gray-400 uppercase">Peak OPS Run-Rate</span>
          <div className="text-2xl sm:text-3xl font-black text-white font-display text-glow-cyan">
            {metrics.ordersPerSecond.toLocaleString()} <span className="text-sm font-normal text-gray-400">ops</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-mono text-cyber-cyan">
            <span>Edge Redis Lock: 0.8ms Latency</span>
          </div>
        </div>

        {/* Active In-Transit Parcels */}
        <div className="glass-panel p-5 rounded-2xl border border-cyber-gold/30 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-cyber-gold/20">
            <Truck className="w-12 h-12" />
          </div>
          <span className="text-xs font-mono text-gray-400 uppercase">Parcels In Transit</span>
          <div className="text-2xl sm:text-3xl font-black text-white font-display text-glow-gold">
            {formatCompactNumber(metrics.activeParcelsInTransit)}
          </div>
          <div className="flex items-center gap-1 text-xs font-mono text-cyber-amber">
            <span>6 Mega Hubs • 42 Cargo Flights</span>
          </div>
        </div>

        {/* On-Time Rate */}
        <div className="glass-panel p-5 rounded-2xl border border-emerald-500/30 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-emerald-500/20">
            <ShieldCheck className="w-12 h-12" />
          </div>
          <span className="text-xs font-mono text-gray-400 uppercase">On-Time SLA Delivery</span>
          <div className="text-2xl sm:text-3xl font-black text-white font-display">
            {metrics.onTimeDeliveryRate}%
          </div>
          <div className="flex items-center gap-1 text-xs font-mono text-emerald-400">
            <span>Autonomous Route Rebalance</span>
          </div>
        </div>
      </div>

      {/* Real-time Streaming Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StreamMetricChart
          title="REAL-TIME GMV FLOW ($M / SECOND)"
          color="#FF1E56"
          gradientId="gmvStreamGrad"
          baseValue={18.8}
          unit="$M/s"
        />
        <StreamMetricChart
          title="LOGISTICS SORTING PACKETS / SECOND"
          color="#00F0FF"
          gradientId="sortStreamGrad"
          baseValue={142.5}
          unit="k PKT/s"
        />
      </div>

      {/* Heatmap & Donut breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GeoSalesHeatmap />
        </div>
        <div>
          <CategoryDonutChart />
        </div>
      </div>

      {/* Edge PoP Latency & Live Feed Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LatencyBarChart />
        </div>

        {/* Real-Time Live Order Stream */}
        <div className="glass-panel rounded-2xl p-5 border border-border flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyber-red animate-ping" />
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Live Global Feed</h3>
            </div>
            <span className="text-[10px] font-mono text-gray-400">SUB-SECOND SYNC</span>
          </div>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="p-2.5 rounded-xl bg-surface-50 border border-white/5 flex items-center justify-between text-xs transition-all hover:border-cyber-cyan/30"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{order.customerCity}, {order.customerCountry}</span>
                    <span className="px-1.5 py-0.2 rounded bg-surface-200 text-[9px] font-mono text-cyber-cyan">
                      {order.priority}
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-gray-400 truncate max-w-[200px]">
                    {order.items[0]?.productName || 'Double 11 Tech Package'}
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="font-bold text-cyber-red">+{formatCurrency(order.total, currency)}</div>
                  <div className="text-[9px] text-gray-500">{order.trackingNumber}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
