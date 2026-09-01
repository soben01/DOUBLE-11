'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGlobalStore } from '@/store/globalStore';
import { Search, X, Flame, Truck, Radar, BarChart3, ShieldAlert, Code2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CommandPalette() {
  const router = useRouter();
  const { isCommandPaletteOpen, setIsCommandPaletteOpen, products, setSelectedTrackingNumber } = useGlobalStore();
  const [query, setQuery] = useState('');

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const navigateTo = (path: string) => {
    setIsCommandPaletteOpen(false);
    router.push(path);
  };

  const trackShipment = (trackingNo: string) => {
    setSelectedTrackingNumber(trackingNo);
    setIsCommandPaletteOpen(false);
    router.push('/tracking');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-surface-100 border border-white/15 rounded-2xl shadow-2xl overflow-hidden glass-panel">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 gap-3">
          <Search className="w-5 h-5 text-cyber-red" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, search deals, hubs, or enter tracking code (e.g. D11-8942-XF)..."
            className="w-full bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none font-mono"
          />
          <button
            onClick={() => setIsCommandPaletteOpen(false)}
            className="p-1 rounded-lg hover:bg-surface-50 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {/* Quick Navigation Commands */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-gray-500 uppercase px-2">Navigation Jump</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => navigateTo('/dashboard')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-surface-50/60 hover:bg-surface-50 text-xs text-gray-300 hover:text-white transition-all text-left"
              >
                <Flame className="w-4 h-4 text-cyber-red" />
                <span>Mission Control</span>
              </button>
              <button
                onClick={() => navigateTo('/ecommerce')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-surface-50/60 hover:bg-surface-50 text-xs text-gray-300 hover:text-white transition-all text-left"
              >
                <ShoppingBag className="w-4 h-4 text-cyber-gold" />
                <span>Storefront Flash Deals</span>
              </button>
              <button
                onClick={() => navigateTo('/logistics')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-surface-50/60 hover:bg-surface-50 text-xs text-gray-300 hover:text-white transition-all text-left"
              >
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>Global Logistics Hubs</span>
              </button>
              <button
                onClick={() => navigateTo('/tracking')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-surface-50/60 hover:bg-surface-50 text-xs text-gray-300 hover:text-white transition-all text-left"
              >
                <Radar className="w-4 h-4 text-cyber-purple" />
                <span>Live Parcel Telemetry</span>
              </button>
              <button
                onClick={() => navigateTo('/developer')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-surface-50/60 hover:bg-surface-50 text-xs text-gray-300 hover:text-white transition-all text-left"
              >
                <Code2 className="w-4 h-4 text-cyber-cyan" />
                <span>Developer OpenAPI</span>
              </button>
              <button
                onClick={() => navigateTo('/settings')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-surface-50/60 hover:bg-surface-50 text-xs text-gray-300 hover:text-white transition-all text-left"
              >
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Cloudflare & Edge Rules</span>
              </button>
            </div>
          </div>

          {/* Direct Tracking Code Shortcuts */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-gray-500 uppercase px-2">Sample Tracking Numbers</span>
            <div className="space-y-1">
              {[
                { no: 'D11-8942-XF', route: 'Shenzhen → Los Angeles (Cargo Jet Flight 77)' },
                { no: 'D11-4401-EU', route: 'Frankfurt → Dubai (Trans-Eurasia Maglev Rail)' },
                { no: 'D11-9923-AP', route: 'Tokyo → Singapore (Pacific Smart Container Ship)' }
              ].map((trk) => (
                <button
                  key={trk.no}
                  onClick={() => trackShipment(trk.no)}
                  className="w-full flex items-center justify-between p-2 rounded-lg bg-surface-50/40 hover:bg-cyber-purple/20 border border-white/5 hover:border-cyber-purple/40 text-xs transition-colors"
                >
                  <div className="flex items-center gap-2 font-mono">
                    <span className="font-bold text-cyber-purple">{trk.no}</span>
                    <span className="text-gray-400 text-[11px]">{trk.route}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Deals match */}
          {filteredProducts.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-gray-500 uppercase px-2">Flash Sale Products</span>
              <div className="space-y-1">
                {filteredProducts.slice(0, 3).map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => navigateTo('/ecommerce')}
                    className="w-full flex items-center justify-between p-2 rounded-lg bg-surface-50/40 hover:bg-cyber-red/20 border border-white/5 hover:border-cyber-red/40 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img src={prod.image} alt={prod.name} className="w-8 h-8 rounded-md object-cover" />
                      <div className="text-left">
                        <div className="font-bold text-white truncate max-w-xs">{prod.name}</div>
                        <div className="text-[10px] text-gray-400 font-mono">${prod.price} (Save {prod.discountPercentage}%)</div>
                      </div>
                    </div>
                    <span className="text-cyber-red font-bold text-xs">View Deal →</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-surface-200 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
          <span>Navigate with mouse or arrow keys</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
