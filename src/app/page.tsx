'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useGlobalStore } from '@/store/globalStore';
import { formatCurrency, formatCompactNumber } from '@/lib/utils';
import GlobalLogisticsGlobe from '@/components/threejs/GlobalLogisticsGlobe';
import GeoSalesHeatmap from '@/components/heatmaps/GeoSalesHeatmap';
import StreamMetricChart from '@/components/charts/StreamMetricChart';
import {
  Flame,
  Zap,
  ShoppingBag,
  Truck,
  Radar,
  ArrowRight,
  ShieldCheck,
  Globe2,
  Sparkles,
  Layers,
  Cpu,
  Clock,
  ChevronRight
} from 'lucide-react';

export default function HomePage() {
  const { metrics, products, addToCart, currency, recentOrders } = useGlobalStore();
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 28, seconds: 45 });

  // Countdown timer simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashDeals = products.filter((p) => p.isFlashDeal);

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      {/* Hero Section: Mega Double 11 Festival Banner */}
      <section className="relative rounded-3xl overflow-hidden glass-panel border border-cyber-red/30 p-6 sm:p-10 bg-gradient-to-b from-red-950/40 via-surface-100 to-surface-200 shadow-2xl">
        {/* Ambient Glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-cyber-red/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-cyber-cyan/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          {/* Festival Live Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyber-red/20 border border-cyber-red/50 shadow-neon-red">
            <span className="w-2.5 h-2.5 rounded-full bg-cyber-red animate-ping" />
            <span className="text-xs font-mono font-black text-white tracking-widest uppercase">
              DOUBLE 11 GLOBAL SHOPPING FESTIVAL 2026
            </span>
          </div>

          {/* Mega Title */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl font-black text-white font-display tracking-tight leading-none">
              THE NEXT GENERATION <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-red via-cyber-gold to-cyber-cyan text-glow-red">
                GLOBAL COMMERCE GRID
              </span>
            </h1>
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl font-sans leading-relaxed">
              Experience the world's most powerful mega-shopping event. Real-time autonomous AGV logistics, sub-second edge ordering on Cloudflare Anycast, and live satellite parcel telemetry.
            </p>
          </div>

          {/* Live GMV Display & Countdown Timer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* Live GMV Box */}
            <div className="p-4 rounded-2xl bg-surface-50/80 border border-white/10 flex flex-col justify-between">
              <span className="text-xs font-mono text-gray-400">GLOBAL ACCUMULATED GMV</span>
              <div className="text-3xl sm:text-4xl font-black text-white font-display text-glow-red mt-1">
                {formatCurrency(metrics.gmvTotal, currency)}
              </div>
              <div className="flex items-center gap-2 mt-2 text-xs font-mono text-emerald-400">
                <span>↑ 24.8% YoY Surge</span>
                <span className="text-gray-500">•</span>
                <span>{metrics.ordersPerSecond.toLocaleString()} Orders / sec</span>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="p-4 rounded-2xl bg-surface-50/80 border border-cyber-red/30 flex flex-col justify-between">
              <span className="text-xs font-mono text-cyber-red font-bold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                MEGA FLASH SALE PEAK COUNTDOWN
              </span>
              <div className="flex items-center gap-2 mt-1 font-mono">
                <div className="flex flex-col items-center px-3 py-1.5 rounded-xl bg-surface-200 border border-white/10">
                  <span className="text-2xl font-black text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] text-gray-500">HOURS</span>
                </div>
                <span className="text-xl font-bold text-cyber-red">:</span>
                <div className="flex flex-col items-center px-3 py-1.5 rounded-xl bg-surface-200 border border-white/10">
                  <span className="text-2xl font-black text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] text-gray-500">MINS</span>
                </div>
                <span className="text-xl font-bold text-cyber-red">:</span>
                <div className="flex flex-col items-center px-3 py-1.5 rounded-xl bg-surface-200 border border-white/10">
                  <span className="text-2xl font-black text-cyber-cyan">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] text-gray-500">SECS</span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-cyber-gold mt-2">🔥 50% Off Vouchers Active</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/ecommerce"
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyber-red to-red-600 text-white font-bold text-sm flex items-center gap-2 shadow-neon-red hover:opacity-95 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore Double 11 Storefront</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/dashboard"
              className="px-6 py-3.5 rounded-2xl bg-surface-50 hover:bg-surface-100 border border-white/15 text-white font-bold text-sm flex items-center gap-2 transition-all"
            >
              <Flame className="w-4 h-4 text-cyber-cyan" />
              <span>Executive Command Center</span>
            </Link>

            <Link
              href="/tracking"
              className="px-6 py-3.5 rounded-2xl bg-surface-50 hover:bg-surface-100 border border-white/15 text-white font-bold text-sm flex items-center gap-2 transition-all"
            >
              <Radar className="w-4 h-4 text-cyber-purple" />
              <span>Live Parcel Telemetry</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3D Global Logistics Orbit & Realtime Flow */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white font-display flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-cyber-cyan" />
              Autonomous Global Supply Chain Mesh
            </h2>
            <p className="text-xs text-gray-400 font-mono">Live Boeing 777-F flights, transcontinental maglev rail & autonomous drone fleets</p>
          </div>
          <Link href="/logistics" className="text-xs font-mono text-cyber-cyan hover:underline flex items-center gap-1">
            <span>Manage All 6 Hubs</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <GlobalLogisticsGlobe height={420} />
      </section>

      {/* Featured Flash Deals Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyber-red/20 text-cyber-red">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-display">Double 11 Flash Sale Deals</h2>
              <p className="text-xs text-gray-400 font-mono">Guaranteed lowest prices with instant autonomous dispatch</p>
            </div>
          </div>
          <Link href="/ecommerce" className="text-xs font-mono text-cyber-red hover:underline flex items-center gap-1">
            <span>View Full Catalog</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flashDeals.slice(0, 3).map((product) => {
            const stockPercent = Math.round((product.soldCount / product.totalStock) * 100);

            return (
              <div
                key={product.id}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-border p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 bg-surface-200">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-cyber-red font-mono text-xs font-black text-white shadow-neon-red">
                      -{product.discountPercentage}% OFF
                    </div>
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-gray-300">
                      {product.originWarehouse.split(' ')[0]}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-cyber-cyan text-[11px]">{product.category}</span>
                      <span className="text-cyber-gold font-bold">★ {product.rating}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white leading-snug">{product.name}</h3>
                    <p className="text-xs text-gray-400 line-clamp-2">{product.description}</p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
                  {/* Stock Depletion Meter */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-cyber-red font-bold">Sold: {product.soldCount}</span>
                      <span className="text-gray-400">Only {product.stock} Left!</span>
                    </div>
                    <div className="w-full bg-surface-200 h-2 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${stockPercent}%` }}
                        className="h-full bg-gradient-to-r from-amber-500 via-red-500 to-cyber-red rounded-full"
                      />
                    </div>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-black text-white font-display">
                        {formatCurrency(product.price, currency)}
                      </div>
                      <div className="text-xs text-gray-500 line-through font-mono">
                        ${product.originalPrice}
                      </div>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyber-red to-red-600 text-white font-bold text-xs shadow-neon-red hover:opacity-90 transition-all flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Grab Flash Deal</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Transaction Heatmap & Real-Time Run Rate */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GeoSalesHeatmap />
        </div>
        <div className="space-y-6">
          <StreamMetricChart
            title="REAL-TIME ORDERS / SEC"
            color="#00F0FF"
            gradientId="cyanGrad"
            baseValue={12.4}
            unit="k OPS"
          />
          <div className="glass-panel rounded-2xl p-5 border border-border space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Live Transaction Ticker</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {recentOrders.slice(0, 4).map((order) => (
                <div key={order.id} className="p-2 rounded-lg bg-surface-50 border border-white/5 text-xs flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-bold text-white">{order.customerCity}, {order.customerCountry}</span>
                    <span className="text-[10px] font-mono text-gray-400">{order.trackingNumber}</span>
                  </div>
                  <span className="font-mono font-bold text-cyber-red">+{formatCurrency(order.total, currency)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
