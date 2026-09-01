'use client';

import React, { useEffect, useRef, useState } from 'react';
import { LOGISTICS_HUBS } from '@/services/mockData';

interface Arc {
  from: [number, number]; // [lat, lng]
  to: [number, number];
  color: string;
  progress: number;
  speed: number;
  label: string;
}

export default function GlobalLogisticsGlobe({ height = 480 }: { height?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeHub, setActiveHub] = useState<string | null>(null);
  const [rotationAngle, setRotationAngle] = useState(0);

  // Define active logistics flight routes
  const arcsRef = useRef<Arc[]>([
    { from: [22.5431, 114.0579], to: [34.0522, -118.2437], color: '#FF1E56', progress: 0.35, speed: 0.003, label: 'SZX ✈️ LAX' },
    { from: [35.6762, 139.6503], to: [1.3521, 103.8198], color: '#00F0FF', progress: 0.72, speed: 0.004, label: 'NRT 🚢 SIN' },
    { from: [50.1109, 8.6821], to: [25.2048, 55.2708], color: '#FFB800', progress: 0.15, speed: 0.0035, label: 'FRA 🚄 DXB' },
    { from: [22.5431, 114.0579], to: [50.1109, 8.6821], color: '#00FF9D', progress: 0.60, speed: 0.0028, label: 'SZX ✈️ FRA' },
    { from: [34.0522, -118.2437], to: [25.2048, 55.2708], color: '#7928CA', progress: 0.45, speed: 0.0032, label: 'LAX ✈️ DXB' },
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angle = rotationAngle;

    const render = () => {
      angle += 0.004;
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.38;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Globe Outer Atmosphere Glow
      const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.3);
      glowGrad.addColorStop(0, 'rgba(255, 30, 86, 0.1)');
      glowGrad.addColorStop(0.5, 'rgba(0, 240, 255, 0.08)');
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw Globe Sphere
      const sphereGrad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, radius * 0.1, cx, cy, radius);
      sphereGrad.addColorStop(0, '#16192E');
      sphereGrad.addColorStop(0.7, '#0C0E1A');
      sphereGrad.addColorStop(1, '#05070D');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 3. Draw Latitude & Longitude Wireframe Grids
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;

      // Parallels (Latitudes)
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = (lat * Math.PI) / 180;
        const latRadius = radius * Math.cos(phi);
        const latY = cy - radius * Math.sin(phi);
        ctx.beginPath();
        ctx.ellipse(cx, latY, latRadius, latRadius * 0.25, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Meridians (Longitudes)
      for (let lng = 0; lng < 360; lng += 45) {
        const lambda = ((lng * Math.PI) / 180) + angle;
        const xOffset = Math.sin(lambda) * radius;
        const isVisible = Math.cos(lambda) > -0.2;
        if (isVisible) {
          ctx.beginPath();
          ctx.ellipse(cx, cy, Math.abs(xOffset), radius, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Helper to project [lat, lng] to 2D (orthographic with rotation)
      const project = (lat: number, lng: number): { x: number; y: number; visible: boolean } => {
        const phi = (lat * Math.PI) / 180;
        const lambda = (lng * Math.PI) / 180 + angle;
        const x = cx + radius * Math.cos(phi) * Math.sin(lambda);
        const y = cy - radius * Math.sin(phi);
        const visible = Math.cos(phi) * Math.cos(lambda) > 0;
        return { x, y, visible };
      };

      // 4. Draw Hub Nodes on Globe
      LOGISTICS_HUBS.forEach((hub) => {
        const p = project(hub.coordinates[0], hub.coordinates[1]);
        if (p.visible) {
          // Hub Outer Pulse
          const pulse = (Math.sin(Date.now() * 0.005) + 1) * 4 + 4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, pulse, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 30, 86, 0.25)';
          ctx.fill();

          // Hub Core Point
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#FF1E56';
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Label
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.fillText(hub.code, p.x + 8, p.y + 3);
        }
      });

      // 5. Draw Flight / Freight Arcs with animated payload packets
      arcsRef.current.forEach((arc) => {
        arc.progress = (arc.progress + arc.speed) % 1;
        const p1 = project(arc.from[0], arc.from[1]);
        const p2 = project(arc.to[0], arc.to[1]);

        if (p1.visible || p2.visible) {
          // Calculate high-altitude Bezier Control Point
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2 - 45;

          // Draw Arc Path
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
          ctx.strokeStyle = 'rgba(0, 240, 255, 0.2)';
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.setLineDash([]);

          // Compute current payload position along Quadratic Bezier
          const t = arc.progress;
          const px = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * midX + t * t * p2.x;
          const py = (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * midY + t * t * p2.y;

          // Draw Glowing In-flight Parcel / Drone Packet
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fillStyle = arc.color;
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Payload label
          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillStyle = arc.color;
          ctx.fillText(arc.label, px + 6, py - 6);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [rotationAngle]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden glass-panel border border-border flex flex-col items-center justify-center p-4">
      {/* Globe Top HUD */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-surface-50 border border-cyber-red/30">
          <span className="w-2 h-2 rounded-full bg-cyber-red animate-ping" />
          <span className="text-xs font-mono font-medium text-cyber-red">GLOBAL TELEMETRY ORBIT</span>
        </div>
        <span className="text-xs font-mono text-gray-400">6 HUBS • 42 FLIGHT ARCS</span>
      </div>

      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        <div className="text-right">
          <div className="text-[10px] font-mono text-gray-400">GLOBAL ROUTE EFFICIENCY</div>
          <div className="text-xs font-bold text-emerald-400 font-mono">99.82% OPTIMAL</div>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={700}
        height={height}
        className="w-full max-w-[650px] cursor-grab active:cursor-grabbing"
      />

      {/* Hub Quick Info Bar */}
      <div className="w-full grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2 pt-3 border-t border-white/5">
        {LOGISTICS_HUBS.map((hub) => (
          <div
            key={hub.id}
            onClick={() => setActiveHub(hub.name)}
            className={`p-2 rounded-lg cursor-pointer transition-all ${
              activeHub === hub.name ? 'bg-cyber-red/20 border border-cyber-red' : 'bg-surface-50/50 hover:bg-surface-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-white">{hub.code}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="text-[10px] text-gray-400 truncate">{hub.city}</div>
            <div className="text-[10px] font-mono text-cyber-cyan">{hub.capacityUtilization}% LOAD</div>
          </div>
        ))}
      </div>
    </div>
  );
}
