'use client';

import React, { useState } from 'react';
import { formatCurrency } from '@/lib/utils';
import { useGlobalStore } from '@/store/globalStore';

interface HeatmapRegion {
  id: string;
  name: string;
  density: number; // 0 - 100
  gmvShare: number; // percentage
  ordersLastHour: number;
  avgOrderValue: number;
  topCategory: string;
  x: number; // SVG coordinates %
  y: number;
  color: string;
}

const REGIONS: HeatmapRegion[] = [
  { id: 'east-asia', name: 'East Asia (China, Japan, Korea)', density: 98, gmvShare: 54.2, ordersLastHour: 840200, avgOrderValue: 142.5, topCategory: 'Electronics & Computing', x: 74, y: 38, color: '#FF1E56' },
  { id: 'north-america', name: 'North America (US & Canada)', density: 88, gmvShare: 24.8, ordersLastHour: 390100, avgOrderValue: 210.0, topCategory: 'Wearables & Luxury', x: 22, y: 34, color: '#FFAC1C' },
  { id: 'europe', name: 'Western & Central Europe', density: 82, gmvShare: 12.5, ordersLastHour: 198400, avgOrderValue: 185.0, topCategory: 'Smart Home & Tech', x: 50, y: 30, color: '#00F0FF' },
  { id: 'southeast-asia', name: 'Southeast Asia (ASEAN)', density: 78, gmvShare: 5.6, ordersLastHour: 145000, avgOrderValue: 88.0, topCategory: 'Smart Home & Fashion', x: 78, y: 56, color: '#00FF9D' },
  { id: 'middle-east', name: 'Middle East & Gulf Region', density: 72, gmvShare: 2.9, ordersLastHour: 62000, avgOrderValue: 340.0, topCategory: 'Luxury & Diamond Watch', x: 60, y: 44, color: '#7928CA' },
];

export default function GeoSalesHeatmap() {
  const { currency } = useGlobalStore();
  const [selectedRegion, setSelectedRegion] = useState<HeatmapRegion>(REGIONS[0]);

  return (
    <div className="glass-panel rounded-2xl p-5 border border-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2 font-display">
            <span className="w-2.5 h-2.5 rounded-full bg-cyber-red animate-pulse" />
            Global Transaction Intensity Heatmap
          </h3>
          <p className="text-xs text-gray-400 font-mono">Real-time edge telemetry aggregated from 280+ Cloudflare Colos</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-gray-400">DENSITY GRADIENT:</span>
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-gray-400">LOW</span>
            <div className="h-2.5 w-24 rounded-full bg-gradient-to-r from-blue-900 via-yellow-500 to-red-600" />
            <span className="text-[10px] text-red-400 font-bold">CRITICAL PEAK</span>
          </div>
        </div>
      </div>

      {/* Interactive Map Layout */}
      <div className="relative w-full h-[280px] bg-surface-200/90 rounded-xl overflow-hidden border border-white/5 cyber-grid">
        {/* World Map SVG Silhouette */}
        <svg viewBox="0 0 1000 500" className="w-full h-full opacity-25">
          <path
            d="M150,150 Q180,100 240,120 T300,200 T220,280 T150,220 Z M450,120 Q520,80 580,110 T560,180 T480,200 Z M700,100 Q800,90 850,160 T820,280 T700,220 Z M200,320 Q260,300 280,380 T240,460 T180,400 Z M520,240 Q620,230 640,360 T560,420 Z M750,320 Q840,320 860,400 T780,440 Z"
            fill="currentColor"
            className="text-gray-500"
          />
        </svg>

        {/* Pulsing Heatmap Hotspots */}
        {REGIONS.map((region) => (
          <div
            key={region.id}
            onClick={() => setSelectedRegion(region)}
            style={{ top: `${region.y}%`, left: `${region.x}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
          >
            {/* Heat Halo */}
            <div
              style={{ backgroundColor: region.color }}
              className="w-16 h-16 rounded-full opacity-20 blur-md animate-ping"
            />
            {/* Core Hotspot */}
            <div
              style={{ borderColor: region.color }}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 bg-surface-100 flex items-center justify-center transition-transform group-hover:scale-125 ${
                selectedRegion.id === region.id ? 'ring-4 ring-cyber-red/50 scale-125' : ''
              }`}
            >
              <div
                style={{ backgroundColor: region.color }}
                className="w-3.5 h-3.5 rounded-full"
              />
            </div>
            {/* Hover Floating Pill */}
            <div className="absolute left-1/2 -bottom-6 -translate-x-1/2 px-2 py-0.5 rounded bg-black/80 border border-white/10 text-[10px] font-mono text-white whitespace-nowrap opacity-90 group-hover:opacity-100">
              {region.name.split(' ')[0]}: {region.gmvShare}%
            </div>
          </div>
        ))}
      </div>

      {/* Selected Region Metrics Card */}
      <div className="mt-4 p-4 rounded-xl bg-surface-50 border border-border/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <div className="text-[11px] text-gray-400 font-mono">SELECTED CORRIDOR</div>
          <div className="text-sm font-bold text-white truncate">{selectedRegion.name}</div>
          <div className="text-[11px] font-mono text-cyber-cyan">Density Index: {selectedRegion.density}/100</div>
        </div>
        <div>
          <div className="text-[11px] text-gray-400 font-mono">GMV SHARE</div>
          <div className="text-lg font-black text-cyber-gold font-display">{selectedRegion.gmvShare}%</div>
          <div className="text-[11px] text-gray-400 font-mono">of Double 11 Total</div>
        </div>
        <div>
          <div className="text-[11px] text-gray-400 font-mono">ORDERS / HOUR</div>
          <div className="text-lg font-black text-white font-mono">{selectedRegion.ordersLastHour.toLocaleString()}</div>
          <div className="text-[11px] text-emerald-400 font-mono">↑ 14.8% YoY Surge</div>
        </div>
        <div>
          <div className="text-[11px] text-gray-400 font-mono">AVG BASKET VALUE</div>
          <div className="text-lg font-black text-cyber-red font-display">
            {formatCurrency(selectedRegion.avgOrderValue, currency)}
          </div>
          <div className="text-[11px] text-gray-400 truncate">Top: {selectedRegion.topCategory}</div>
        </div>
      </div>
    </div>
  );
}
