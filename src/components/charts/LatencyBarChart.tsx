'use client';

import React from 'react';
import { EDGE_NODES } from '@/services/mockData';

export default function LatencyBarChart() {
  const maxLatency = 25;

  return (
    <div className="glass-panel rounded-2xl p-5 border border-border flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xs font-mono font-bold tracking-wider text-gray-300">CLOUDFLARE EDGE POP LATENCY</h3>
          <p className="text-[10px] text-gray-500 font-mono">Global Anycast edge nodes time-to-first-byte (TTFB)</p>
        </div>
        <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
          GLOBAL AVG: 11.4ms
        </span>
      </div>

      <div className="space-y-3">
        {EDGE_NODES.map((node) => {
          const widthPercent = (node.latencyMs / maxLatency) * 100;
          return (
            <div key={node.id} className="space-y-1">
              <div className="flex justify-between items-center text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white bg-surface-50 px-1.5 py-0.5 rounded border border-white/5">{node.colo}</span>
                  <span className="text-gray-400 text-[11px]">{node.region}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-cyber-cyan font-medium">{node.throughputRps.toLocaleString()} req/s</span>
                  <span className="font-bold text-white w-12 text-right">{node.latencyMs} ms</span>
                </div>
              </div>
              <div className="w-full bg-surface-200 h-2 rounded-full overflow-hidden">
                <div
                  style={{ width: `${widthPercent}%` }}
                  className={`h-full rounded-full transition-all duration-700 ${
                    node.latencyMs < 10
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                      : node.latencyMs < 16
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-400'
                      : 'bg-gradient-to-r from-amber-500 to-red-500'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
