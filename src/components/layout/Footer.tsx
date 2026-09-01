'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Cloud, Globe, Cpu, Terminal, Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-surface-200/90 backdrop-blur-md mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-cyber-red flex items-center justify-center font-bold text-white text-xs">
                11
              </div>
              <span className="font-display font-black text-white text-base">DOUBLE<span className="text-cyber-red">11</span> ECOSYSTEM</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Autonomous global shopping festival and mega supply chain routing engine powered by Cloudflare Workers, Anycast edge routing & real-time telemetry.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
              <ShieldCheck className="w-4 h-4" />
              <span>Zero-Trust Enterprise Grade</span>
            </div>
          </div>

          {/* Quick Hubs */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Logistics Spoke Gateways</h4>
            <ul className="space-y-1.5 text-xs text-gray-400 font-mono">
              <li>• SZX-01: Shenzhen Mega Port (AGV 99.4%)</li>
              <li>• NRT-02: Tokyo Aero Cyberport (Autonomous)</li>
              <li>• FRA-03: Frankfurt Central Hub (Eurasia)</li>
              <li>• LAX-04: Los Angeles Pacific Gateway</li>
              <li>• DXB-05: Dubai Oasis Middle-East Hub</li>
            </ul>
          </div>

          {/* Cloudflare Edge Infra */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Cloudflare Edge Infra</h4>
            <div className="space-y-1.5 text-xs text-gray-400 font-mono">
              <div className="flex items-center gap-2">
                <Cloud className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>Cloudflare Pages + Next-on-Pages</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-cyber-gold" />
                <span>Edge Workers & KV Concurrency</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>Anycast DNS & SSL/TLS Full Strict</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-cyber-purple" />
                <span>Turnstile Smart Bot Defense</span>
              </div>
            </div>
          </div>

          {/* Fast Navigation */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Platform Portals</h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li><Link href="/dashboard" className="hover:text-cyber-red transition-colors">→ Executive Mission Control</Link></li>
              <li><Link href="/ecommerce" className="hover:text-cyber-red transition-colors">→ Flash Deals & Catalog</Link></li>
              <li><Link href="/tracking" className="hover:text-cyber-red transition-colors">→ Live Parcel Telemetry</Link></li>
              <li><Link href="/developer" className="hover:text-cyber-red transition-colors">→ OpenAPI & Edge SDKs</Link></li>
              <li><Link href="/settings" className="hover:text-cyber-red transition-colors">→ Custom Domain & Hosting</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2">
            <span>© 2026 DOUBLE11 Global Architecture. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              EDGE NODE: ORD/NRT-PROD-01
            </span>
            <span>BUILD: v1.0.0-PROD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
