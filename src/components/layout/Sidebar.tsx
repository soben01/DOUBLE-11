'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Truck,
  Radar,
  BarChart3,
  ShieldAlert,
  Code2,
  Settings,
  LogIn,
  Flame,
  Globe2,
  Cpu
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Festival Portal', icon: Flame, badge: 'HOT', color: 'text-cyber-red' },
  { href: '/dashboard', label: 'Mission Control', icon: LayoutDashboard, badge: 'LIVE', color: 'text-cyber-cyan' },
  { href: '/ecommerce', label: 'E-Commerce Store', icon: ShoppingBag, badge: '50% OFF', color: 'text-cyber-gold' },
  { href: '/logistics', label: 'Global Logistics', icon: Truck, badge: '6 HUBS', color: 'text-emerald-400' },
  { href: '/tracking', label: 'Parcel Telemetry', icon: Radar, badge: 'GPS', color: 'text-cyber-purple' },
  { href: '/analytics', label: 'BI Analytics', icon: BarChart3, color: 'text-cyber-blue' },
  { href: '/admin', label: 'Admin & Inventory', icon: ShieldAlert, color: 'text-amber-400' },
  { href: '/developer', label: 'Developer Portal', icon: Code2, badge: 'API', color: 'text-cyan-300' },
  { href: '/login', label: 'Persona Auth', icon: LogIn, color: 'text-gray-300' },
  { href: '/settings', label: 'Cloudflare & Edge', icon: Settings, color: 'text-gray-400' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 hidden lg:flex flex-col justify-between border-r border-border bg-surface-200/50 p-4 min-h-[calc(100vh-5rem)]">
      {/* Navigation Group */}
      <div className="space-y-6">
        <div className="px-2">
          <span className="text-[10px] font-mono font-bold tracking-widest text-gray-500 uppercase">
            Platform Modules
          </span>
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-cyber-red/15 text-white border border-cyber-red/40 shadow-neon-red/30'
                    : 'text-gray-400 hover:text-white hover:bg-surface-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-cyber-red' : item.color} group-hover:scale-110`} />
                  <span className="font-semibold">{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold ${
                      isActive ? 'bg-cyber-red text-white' : 'bg-surface-50 text-gray-400 border border-white/5'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Edge System Health Widget */}
      <div className="mt-auto pt-4 border-t border-white/5">
        <div className="p-3 rounded-xl bg-surface-100 border border-border/80 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-gray-400 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyber-cyan" />
              EDGE MESH
            </span>
            <span className="text-emerald-400 font-bold">OPTIMAL</span>
          </div>
          <div className="w-full bg-surface-200 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full w-[99.4%]" />
          </div>
          <div className="flex items-center justify-between text-[9px] font-mono text-gray-500">
            <span>280+ ANYCAST POPS</span>
            <span>0.00% LOSS</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
