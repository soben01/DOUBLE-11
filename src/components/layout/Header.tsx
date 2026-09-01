'use client';

import React from 'react';
import Link from 'next/link';
import { useGlobalStore } from '@/store/globalStore';
import { USER_PERSONAS } from '@/services/mockData';
import { formatCurrency, formatCompactNumber } from '@/lib/utils';
import {
  ShoppingCart,
  Bell,
  Search,
  Volume2,
  VolumeX,
  Zap,
  Radio,
  ChevronDown,
  Globe
} from 'lucide-react';

export default function Header() {
  const {
    activePersona,
    setActivePersona,
    currency,
    setCurrency,
    isAudioEnabled,
    toggleAudio,
    cart,
    setIsCartOpen,
    setIsCommandPaletteOpen,
    alerts,
    setIsNotificationDrawerOpen,
    metrics
  } = useGlobalStore();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const unreadAlertsCount = alerts.length;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-xl">
      {/* Top Banner: Double 11 Live GMV Ticker */}
      <div className="w-full bg-gradient-to-r from-red-950/60 via-surface-100 to-red-950/60 border-b border-white/5 px-4 py-1.5 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyber-red/20 border border-cyber-red/40 text-cyber-red font-bold text-[10px] animate-pulse">
            <Radio className="w-3 h-3" />
            DOUBLE 11 LIVE STREAM
          </div>
          <div className="hidden sm:flex items-center gap-4 text-gray-300">
            <span>
              GLOBAL GMV: <strong className="text-white text-glow-red font-bold">{formatCurrency(metrics.gmvTotal, currency)}</strong>
            </span>
            <span className="text-gray-500">|</span>
            <span>
              PEAK OPS: <strong className="text-cyber-cyan">{metrics.ordersPerSecond.toLocaleString()} /sec</strong>
            </span>
            <span className="text-gray-500">|</span>
            <span>
              PARCELS IN FLIGHT: <strong className="text-cyber-amber">{formatCompactNumber(metrics.activeParcelsInTransit)}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-gray-400">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="hidden md:inline">CLOUDFLARE EDGE:</span>
            <span className="text-emerald-400 font-bold">100% OPERATIONAL</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-red to-cyber-gold p-0.5 shadow-neon-red transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-surface-200 rounded-[10px] flex items-center justify-center font-black text-lg text-white font-display">
                11
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black text-lg tracking-wider text-white">DOUBLE<span className="text-cyber-red">11</span></span>
                <span className="px-1.5 py-0.2 rounded bg-cyber-red/20 text-cyber-red text-[9px] font-mono font-extrabold">2026 MEGA</span>
              </div>
              <span className="text-[10px] font-mono text-gray-400">Global Commerce & Logistics Grid</span>
            </div>
          </Link>
        </div>

        {/* Global Search Bar trigger (Cmd+K) */}
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="hidden md:flex items-center justify-between gap-4 w-72 lg:w-96 px-3.5 py-2 rounded-xl bg-surface-50 border border-white/10 hover:border-cyber-red/40 transition-colors text-xs text-gray-400 shadow-inner group"
        >
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-gray-400 group-hover:text-cyber-red transition-colors" />
            <span>Search products, flights, hubs, tracking IDs...</span>
          </div>
          <kbd className="px-2 py-0.5 rounded bg-surface-200 border border-white/10 text-[10px] font-mono text-gray-300">
            ⌘K
          </kbd>
        </button>

        {/* Action Controls & Persona Switcher */}
        <div className="flex items-center gap-3">
          {/* Currency Switcher */}
          <div className="hidden sm:flex items-center bg-surface-50 border border-white/10 rounded-lg p-0.5 text-xs font-mono">
            {(['USD', 'CNY', 'EUR'] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={`px-2 py-1 rounded-md transition-all ${
                  currency === c ? 'bg-cyber-red text-white font-bold' : 'text-gray-400 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Audio Toggle */}
          <button
            onClick={toggleAudio}
            title={isAudioEnabled ? "Sound Effects Enabled" : "Sound Effects Muted"}
            className="p-2 rounded-xl bg-surface-50 border border-white/10 text-gray-300 hover:text-white hover:border-cyber-red/40 transition-colors"
          >
            {isAudioEnabled ? <Volume2 className="w-4 h-4 text-cyber-cyan" /> : <VolumeX className="w-4 h-4 text-gray-500" />}
          </button>

          {/* Notification Center */}
          <button
            onClick={() => setIsNotificationDrawerOpen(true)}
            className="relative p-2 rounded-xl bg-surface-50 border border-white/10 text-gray-300 hover:text-white hover:border-cyber-red/40 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cyber-red text-[10px] font-bold text-white flex items-center justify-center shadow-neon-red">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyber-red to-red-600 text-white font-bold text-xs shadow-neon-red hover:opacity-90 transition-opacity"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalCartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-white text-cyber-red font-mono text-[10px] font-extrabold">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* Persona Switcher Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 p-1.5 pr-2 rounded-xl bg-surface-50 border border-white/10 hover:border-cyber-red/40 transition-all">
              <img
                src={activePersona.avatar}
                alt={activePersona.name}
                className="w-7 h-7 rounded-lg object-cover border border-white/20"
              />
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-bold text-white leading-tight">{activePersona.name}</span>
                <span className="text-[9px] font-mono text-cyber-cyan">{activePersona.badge}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>

            {/* Persona Switcher Menu */}
            <div className="absolute right-0 top-full mt-2 w-64 p-2 rounded-xl bg-surface-100 border border-white/15 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="px-3 py-1.5 border-b border-white/10 mb-1">
                <span className="text-[10px] font-mono text-gray-400 uppercase">Simulate Role Persona</span>
              </div>
              {USER_PERSONAS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePersona(p)}
                  className={`w-full flex items-center gap-2.5 p-2 rounded-lg text-left transition-colors ${
                    activePersona.id === p.id ? 'bg-cyber-red/20 border border-cyber-red/40' : 'hover:bg-surface-50'
                  }`}
                >
                  <img src={p.avatar} alt={p.name} className="w-6 h-6 rounded-md object-cover" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">{p.name}</span>
                    <span className="text-[10px] text-gray-400 font-mono">{p.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
