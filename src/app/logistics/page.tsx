'use client';

import React, { useState } from 'react';
import { useGlobalStore } from '@/store/globalStore';
import GlobalLogisticsGlobe from '@/components/threejs/GlobalLogisticsGlobe';
import {
  Truck,
  Plane,
  Radio,
  RefreshCw,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Zap,
  CheckCircle2,
  Ship,
  Compass
} from 'lucide-react';

export default function LogisticsPage() {
  const { hubs, updateHubCapacity, addAlert } = useGlobalStore();
  const [rebalancing, setRebalancing] = useState(false);
  const [selectedHub, setSelectedHub] = useState(hubs[0]);

  const handleSimulateRebalance = () => {
    setRebalancing(true);
    setTimeout(() => {
      hubs.forEach((h) => {
        const delta = Math.floor((Math.random() - 0.5) * 8);
        updateHubCapacity(h.id, delta);
      });
      addAlert({
        id: `alert-reb-${Date.now()}`,
        type: 'SUCCESS',
        title: 'Global Hub Load Rebalanced',
        message: 'Re-routed 180,000 parcels across Frankfurt, Shenzhen, and Los Angeles spokes.',
        timestamp: 'Just now',
        source: 'LOGISTICS_DISPATCH'
      });
      setRebalancing(false);
    }, 1500);
  };

  const totalAircraft = hubs.reduce((sum, h) => sum + h.activeAircrafts, 0);
  const totalDrones = hubs.reduce((sum, h) => sum + h.autonomousDrones, 0);
  const totalTrucks = hubs.reduce((sum, h) => sum + h.activeTrucks, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono text-[10px] font-bold">
              AUTONOMOUS FLEET & SPOKE NETWORK
            </span>
            <span className="text-xs font-mono text-gray-400">DOUBLE 11 LOGISTICS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
            Global Supply Chain Command
          </h1>
        </div>

        <button
          onClick={handleSimulateRebalance}
          disabled={rebalancing}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-600 text-white font-bold text-xs flex items-center gap-2 shadow-neon-cyan hover:opacity-90 disabled:opacity-50 transition-all font-mono"
        >
          <RefreshCw className={`w-4 h-4 ${rebalancing ? 'animate-spin' : ''}`} />
          <span>{rebalancing ? 'Rebalancing Mesh...' : 'Rebalance Global Hubs'}</span>
        </button>
      </div>

      {/* Fleet Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cyber-red/20 text-cyber-red">
            <Plane className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white font-display">{totalAircraft} Active</div>
            <div className="text-[11px] text-gray-400 font-mono">Boeing 777-F Cargo Jets</div>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cyber-cyan/20 text-cyber-cyan">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white font-display">{totalDrones} Fleet</div>
            <div className="text-[11px] text-gray-400 font-mono">Autonomous 8K Drones</div>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cyber-gold/20 text-cyber-gold">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white font-display">{totalTrucks.toLocaleString()} Units</div>
            <div className="text-[11px] text-gray-400 font-mono">Ground Electric Freight</div>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white font-display">99.4% AGV</div>
            <div className="text-[11px] text-emerald-400 font-mono">Robotic Picking Rate</div>
          </div>
        </div>
      </div>

      {/* 3D Visual Mesh */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider">
          Real-time Intercontinental Transit Orbit
        </h3>
        <GlobalLogisticsGlobe height={420} />
      </div>

      {/* Hubs Status Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            All 6 Global Super-Logistics Hubs
          </h3>
          <span className="text-xs font-mono text-emerald-400">6 / 6 ALL OPERATIONAL</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hubs.map((hub) => {
            const isSelected = selectedHub.id === hub.id;
            const isHighLoad = hub.capacityUtilization > 92;

            return (
              <div
                key={hub.id}
                onClick={() => setSelectedHub(hub)}
                className={`glass-panel p-5 rounded-2xl cursor-pointer border transition-all ${
                  isSelected ? 'border-cyber-cyan shadow-neon-cyan/40 bg-surface-50' : 'border-border hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-surface-200 font-mono text-xs font-bold text-white border border-white/10">
                      {hub.code}
                    </span>
                    <span className="text-xs font-bold text-white">{hub.city}, {hub.country}</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                      isHighLoad ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                    }`}
                  >
                    {hub.status}
                  </span>
                </div>

                <div className="space-y-3">
                  {/* Capacity Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-gray-400">Warehouse Utilization:</span>
                      <span className={`font-bold ${isHighLoad ? 'text-amber-400' : 'text-cyber-cyan'}`}>
                        {hub.capacityUtilization.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-surface-200 h-2 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${hub.capacityUtilization}%` }}
                        className={`h-full rounded-full transition-all duration-500 ${
                          isHighLoad ? 'bg-amber-500' : 'bg-gradient-to-r from-emerald-500 to-cyan-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Hub Stats Matrix */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5 font-mono text-[11px]">
                    <div className="p-2 rounded-lg bg-surface-200/50">
                      <div className="text-gray-500 text-[10px]">INBOUND / HR</div>
                      <div className="font-bold text-white">{hub.inboundPerHour.toLocaleString()} pkts</div>
                    </div>
                    <div className="p-2 rounded-lg bg-surface-200/50">
                      <div className="text-gray-500 text-[10px]">OUTBOUND / HR</div>
                      <div className="font-bold text-white">{hub.outboundPerHour.toLocaleString()} pkts</div>
                    </div>
                    <div className="p-2 rounded-lg bg-surface-200/50">
                      <div className="text-gray-500 text-[10px]">CARGO JETS</div>
                      <div className="font-bold text-cyber-red">{hub.activeAircrafts} Planes</div>
                    </div>
                    <div className="p-2 rounded-lg bg-surface-200/50">
                      <div className="text-gray-500 text-[10px]">DRONE FLEET</div>
                      <div className="font-bold text-cyber-cyan">{hub.autonomousDrones} Drones</div>
                    </div>
                  </div>

                  <div className="text-[10px] font-mono text-gray-400">
                    Automation: <strong className="text-gray-200">{hub.automationLevel}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
