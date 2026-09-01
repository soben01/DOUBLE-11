'use client';

import React, { useEffect, useState } from 'react';

interface DataPoint {
  time: string;
  value: number;
}

export default function StreamMetricChart({
  title = "REAL-TIME GMV RUN RATE ($M / SEC)",
  color = "#FF1E56",
  gradientId = "redGrad",
  baseValue = 18.5,
  unit = "$M/s"
}: {
  title?: string;
  color?: string;
  gradientId?: string;
  baseValue?: number;
  unit?: string;
}) {
  const [data, setData] = useState<DataPoint[]>(() => {
    const initial: DataPoint[] = [];
    const now = Date.now();
    for (let i = 20; i >= 0; i--) {
      const t = new Date(now - i * 2000);
      initial.push({
        time: t.toLocaleTimeString('en-US', { hour12: false, minute: '2-digit', second: '2-digit' }),
        value: baseValue + (Math.sin(i * 0.8) * 3 + Math.random() * 2)
      });
    }
    return initial;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setData((prev) => {
        const last = prev[prev.length - 1]?.value || baseValue;
        const delta = (Math.random() - 0.48) * 2;
        const nextVal = Math.max(baseValue * 0.6, Math.min(baseValue * 1.6, last + delta));
        const newPoint = {
          time: now.toLocaleTimeString('en-US', { hour12: false, minute: '2-digit', second: '2-digit' }),
          value: parseFloat(nextVal.toFixed(2))
        };
        return [...prev.slice(1), newPoint];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [baseValue]);

  // Compute SVG Path points
  const width = 600;
  const height = 160;
  const minVal = Math.min(...data.map((d) => d.value)) * 0.9;
  const maxVal = Math.max(...data.map((d) => d.value)) * 1.1;

  const getX = (index: number) => (index / (data.length - 1)) * width;
  const getY = (val: number) => height - ((val - minVal) / (maxVal - minVal || 1)) * (height - 30) - 15;

  const points = data.map((d, i) => `${getX(i)},${getY(d.value)}`).join(' ');
  const areaPoints = `${getX(0)},${height} ${points} ${getX(data.length - 1)},${height}`;

  const currentVal = data[data.length - 1]?.value ?? baseValue;

  return (
    <div className="glass-panel rounded-2xl p-5 border border-border flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: color }} />
          <span className="text-xs font-mono font-bold tracking-wider text-gray-300">{title}</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono">
          <span className="text-xl font-black text-white">{currentVal.toFixed(2)}</span>
          <span className="text-xs text-gray-400 font-medium">{unit}</span>
        </div>
      </div>

      <div className="relative w-full h-[160px] overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1="0" y1={height * 0.25} x2={width} y2={height * 0.25} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="0" y1={height * 0.5} x2={width} y2={height * 0.5} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
          <line x1="0" y1={height * 0.75} x2={width} y2={height * 0.75} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />

          {/* Filled Area */}
          <polygon points={areaPoints} fill={`url(#${gradientId})`} />

          {/* Glowing Line */}
          <polyline
            points={points}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Latest Point Indicator */}
          {data.length > 0 && (
            <circle
              cx={getX(data.length - 1)}
              cy={getY(currentVal)}
              r="4.5"
              fill="#FFFFFF"
              stroke={color}
              strokeWidth="2"
              className="animate-pulse"
            />
          )}
        </svg>
      </div>

      <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 mt-2 border-t border-white/5 pt-2">
        <span>{data[0]?.time}</span>
        <span>STREAM BUFFER: 20 SAMPLES</span>
        <span>{data[data.length - 1]?.time}</span>
      </div>
    </div>
  );
}
