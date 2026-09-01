'use client';

import React from 'react';
import { useGlobalStore } from '@/store/globalStore';
import { X, Bell, AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';

export default function NotificationDrawer() {
  const { isNotificationDrawerOpen, setIsNotificationDrawerOpen, alerts } = useGlobalStore();

  if (!isNotificationDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-surface-100 border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl glass-panel">
          {/* Top Header */}
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-cyber-red/20 text-cyber-red">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-display">System Notifications & Alerts</h3>
                  <p className="text-[11px] font-mono text-gray-400">Live stream from Cloudflare Edge & Logistics</p>
                </div>
              </div>
              <button
                onClick={() => setIsNotificationDrawerOpen(false)}
                className="p-1.5 rounded-lg hover:bg-surface-50 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Alert List */}
            <div className="mt-4 space-y-3 max-h-[calc(100vh-14rem)] overflow-y-auto pr-1">
              {alerts.map((alert) => {
                const isCritical = alert.type === 'CRITICAL' || alert.type === 'WARNING';
                const isSuccess = alert.type === 'SUCCESS';

                return (
                  <div
                    key={alert.id}
                    className={`p-3.5 rounded-xl border transition-all ${
                      isCritical
                        ? 'bg-amber-950/20 border-amber-500/30'
                        : isSuccess
                        ? 'bg-emerald-950/20 border-emerald-500/30'
                        : 'bg-surface-50 border-white/5'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {isCritical ? (
                        <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      ) : isSuccess ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <Info className="w-4 h-4 text-cyber-cyan flex-shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white">{alert.title}</span>
                          <span className="text-[10px] font-mono text-gray-400">{alert.timestamp}</span>
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed">{alert.message}</p>
                        <div className="pt-1">
                          <span className="px-1.5 py-0.5 rounded bg-surface-200 text-[9px] font-mono text-gray-400 border border-white/5">
                            SOURCE: {alert.source}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
            <span>TOTAL ALERTS: {alerts.length}</span>
            <button
              onClick={() => setIsNotificationDrawerOpen(false)}
              className="px-3 py-1.5 rounded-lg bg-surface-50 hover:bg-surface-200 text-white font-medium text-xs transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
