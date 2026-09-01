'use client';

import React, { useState } from 'react';
import { useGlobalStore } from '@/store/globalStore';
import {
  Search,
  Radar,
  Plane,
  Truck,
  ShieldCheck,
  Thermometer,
  Droplets,
  Gauge,
  Battery,
  MapPin,
  CheckCircle2,
  Clock,
  QrCode,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function TrackingPage() {
  const { shipments, selectedTrackingNumber, setSelectedTrackingNumber, addShipmentEvent } = useGlobalStore();
  const [searchInput, setSearchInput] = useState(selectedTrackingNumber);
  const [pinging, setPinging] = useState(false);

  const currentShipment = shipments[selectedTrackingNumber] || shipments['D11-8942-XF'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (shipments[searchInput.trim()]) {
      setSelectedTrackingNumber(searchInput.trim());
    }
  };

  const handleSendSensorPing = () => {
    setPinging(true);
    setTimeout(() => {
      addShipmentEvent(
        currentShipment.trackingNumber,
        `Live GPS telemetry ping received at ${new Date().toLocaleTimeString()} UTC. All sensor parameters nominal.`
      );
      setPinging(false);
    }, 800);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Tracking Search & Presets */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-purple-950/40 via-surface-100 to-surface-200 border border-cyber-purple/30 glass-panel">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-purple/20 border border-cyber-purple/40 text-cyber-purple font-mono text-xs font-bold">
            <Radar className="w-3.5 h-3.5 animate-spin" />
            <span>REAL-TIME SATELLITE & SENSOR TELEMETRY</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white font-display">
            Double 11 Live Parcel Telemetry
          </h1>

          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Enter Tracking Number (e.g. D11-8942-XF, D11-4401-EU, D11-9923-AP)"
                className="w-full bg-surface-50 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-xs sm:text-sm font-mono text-white placeholder-gray-500 uppercase"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyber-purple to-indigo-600 text-white font-bold text-xs sm:text-sm shadow-lg hover:opacity-90 transition-all font-mono"
            >
              Track
            </button>
          </form>

          {/* Quick Tracking Presets */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono">
            <span className="text-gray-400">Sample Routes:</span>
            {['D11-8942-XF', 'D11-4401-EU', 'D11-9923-AP'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setSearchInput(code);
                  setSelectedTrackingNumber(code);
                }}
                className={`px-2.5 py-1 rounded-lg border transition-all ${
                  selectedTrackingNumber === code
                    ? 'bg-cyber-purple/30 border-cyber-purple text-white font-bold'
                    : 'bg-surface-50 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Shipment Header Card */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <span className="text-xl sm:text-2xl font-black text-white font-mono">{currentShipment.trackingNumber}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-cyber-cyan/20 text-cyber-cyan font-mono text-xs font-bold border border-cyber-cyan/30">
                {currentShipment.status}
              </span>
            </div>
            <div className="text-xs text-gray-400 font-mono flex items-center gap-2">
              <span>Carrier: <strong className="text-gray-200">{currentShipment.carrier}</strong></span>
              <span>•</span>
              <span>Service: <strong className="text-gray-200">{currentShipment.serviceType}</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSendSensorPing}
              disabled={pinging}
              className="px-4 py-2 rounded-xl bg-surface-50 hover:bg-surface-200 border border-white/10 text-xs font-mono text-white flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyber-purple" />
              <span>{pinging ? 'Pinging Satellites...' : 'Trigger Telemetry Ping'}</span>
            </button>
          </div>
        </div>

        {/* Origin & Destination & Estimated Delivery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-surface-50 border border-white/5 space-y-1">
            <div className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-cyber-red" />
              ORIGIN SPOKE
            </div>
            <div className="text-sm font-bold text-white">{currentShipment.origin.city}, {currentShipment.origin.country}</div>
            <div className="text-xs text-gray-400 font-mono truncate">{currentShipment.origin.hubName}</div>
          </div>

          <div className="p-4 rounded-2xl bg-surface-50 border border-white/5 space-y-1">
            <div className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
              <Plane className="w-3.5 h-3.5 text-cyber-cyan" />
              CURRENT IN-TRANSIT POSITION
            </div>
            <div className="text-sm font-bold text-cyber-cyan truncate">{currentShipment.currentLocation.name}</div>
            <div className="text-xs text-gray-400 font-mono">
              GPS: {currentShipment.currentLocation.coordinates[0].toFixed(2)}°N, {currentShipment.currentLocation.coordinates[1].toFixed(2)}°E
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-surface-50 border border-white/5 space-y-1">
            <div className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              ESTIMATED ARRIVAL
            </div>
            <div className="text-sm font-bold text-emerald-400 font-display">{currentShipment.estimatedDelivery}</div>
            <div className="text-xs text-gray-400 font-mono truncate">{currentShipment.destination.city}, {currentShipment.destination.country}</div>
          </div>
        </div>

        {/* Transit Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-gray-400">Intercontinental Route Completion</span>
            <span className="text-cyber-cyan font-bold">{currentShipment.progressPercent}% Completed</span>
          </div>
          <div className="w-full bg-surface-200 h-3 rounded-full overflow-hidden p-0.5 border border-white/5">
            <div
              style={{ width: `${currentShipment.progressPercent}%` }}
              className="h-full bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-700 shadow-neon-cyan"
            />
          </div>
        </div>

        {/* Live Sensor Gauges Matrix */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider">
            Active IoT Smart Cargo Pod Telemetry
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono">
            <div className="p-3 rounded-xl bg-surface-50 border border-white/5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>CLIMATE TEMP</span>
                <Thermometer className="w-4 h-4 text-cyber-red" />
              </div>
              <div className="text-xl font-bold text-white mt-2">{currentShipment.currentSensorData.temperature}°C</div>
              <span className="text-[10px] text-emerald-400">STABILIZED</span>
            </div>

            <div className="p-3 rounded-xl bg-surface-50 border border-white/5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>HUMIDITY</span>
                <Droplets className="w-4 h-4 text-cyber-cyan" />
              </div>
              <div className="text-xl font-bold text-white mt-2">{currentShipment.currentSensorData.humidity}% RH</div>
              <span className="text-[10px] text-emerald-400">OPTIMAL</span>
            </div>

            <div className="p-3 rounded-xl bg-surface-50 border border-white/5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>TRANSIT SPEED</span>
                <Gauge className="w-4 h-4 text-cyber-gold" />
              </div>
              <div className="text-xl font-bold text-white mt-2">{currentShipment.currentSensorData.speed} km/h</div>
              <span className="text-[10px] text-cyber-cyan">CRUISE POWER</span>
            </div>

            <div className="p-3 rounded-xl bg-surface-50 border border-white/5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>BEACON POWER</span>
                <Battery className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-xl font-bold text-white mt-2">{currentShipment.currentSensorData.battery}%</div>
              <span className="text-[10px] text-emerald-400">SOLAR CHARGED</span>
            </div>

            <div className="p-3 rounded-xl bg-surface-50 border border-white/5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-gray-400 text-xs">
                <span>G-FORCE IMPACT</span>
                <ShieldCheck className="w-4 h-4 text-cyber-purple" />
              </div>
              <div className="text-xl font-bold text-white mt-2">{currentShipment.currentSensorData.gForce} G</div>
              <span className="text-[10px] text-emerald-400">SMOOTH FLIGHT</span>
            </div>
          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="space-y-4 pt-4 border-t border-white/10">
          <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            Verification Checkpoints & Customs Milestones
          </h3>

          <div className="space-y-4 relative pl-6 border-l-2 border-surface-50">
            {currentShipment.milestones.map((m, idx) => (
              <div key={idx} className="relative group">
                {/* Dot */}
                <div
                  className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    m.completed
                      ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                      : m.active
                      ? 'bg-cyber-cyan border-white animate-ping'
                      : 'bg-surface-200 border-gray-600'
                  }`}
                />

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{m.title}</span>
                    <span className="text-xs font-mono text-gray-400">({m.time})</span>
                  </div>
                  <div className="text-xs font-mono text-gray-400 flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-cyber-cyan" />
                    <span>{m.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Telemetry Event Logs */}
        {currentShipment.events.length > 0 && (
          <div className="p-4 rounded-2xl bg-surface-200/60 border border-white/5 space-y-2">
            <div className="text-xs font-mono font-bold text-gray-400 uppercase">Live Sensor Event Logs</div>
            <div className="space-y-1.5">
              {currentShipment.events.map((evt) => (
                <div key={evt.id} className="text-xs font-mono text-gray-300 flex items-start gap-2">
                  <span className="text-cyber-cyan">[{new Date(evt.timestamp).toLocaleTimeString()} UTC]</span>
                  <span>{evt.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
