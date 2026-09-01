'use client';

import React from 'react';

const CATEGORIES = [
  { name: 'Electronics & Mobiles', share: 42, color: '#FF1E56', gmv: '$4.97B' },
  { name: 'Computing & GPUs', share: 26, color: '#00F0FF', gmv: '$3.08B' },
  { name: 'Smart Home & Robotics', share: 16, color: '#FFB800', gmv: '$1.89B' },
  { name: 'Wearables & Audio', share: 10, color: '#00FF9D', gmv: '$1.18B' },
  { name: 'Luxury & Collectibles', share: 6, color: '#7928CA', gmv: '$0.71B' }
];

export default function CategoryDonutChart() {
  let cumulativePercent = 0;

  return (
    <div className="glass-panel rounded-2xl p-5 border border-border flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-mono font-bold tracking-wider text-gray-300">GMV CATEGORY BREAKDOWN</h3>
        <span className="text-[11px] font-mono text-emerald-400">TOTAL 5 CATEGORIES</span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* SVG Donut */}
        <div className="relative w-40 h-40 flex-shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            {CATEGORIES.map((cat, i) => {
              const strokeDasharray = `${cat.share} ${100 - cat.share}`;
              const strokeDashoffset = -cumulativePercent;
              cumulativePercent += cat.share;

              return (
                <circle
                  key={i}
                  cx="50"
                  cy="50"
                  r="38"
                  fill="transparent"
                  stroke={cat.color}
                  strokeWidth="14"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500 hover:opacity-80"
                />
              );
            })}
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-mono text-gray-400">TOTAL GMV</span>
            <span className="text-sm font-black text-white font-display">$11.85B</span>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full space-y-2">
          {CATEGORIES.map((cat, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-gray-300 font-medium">{cat.name}</span>
              </div>
              <div className="flex items-center gap-3 font-mono">
                <span className="text-gray-400">{cat.share}%</span>
                <span className="font-bold text-white">{cat.gmv}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
