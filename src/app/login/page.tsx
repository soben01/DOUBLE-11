'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGlobalStore } from '@/store/globalStore';
import { USER_PERSONAS } from '@/services/mockData';
import { UserPersona } from '@/types';
import { ShieldCheck, LogIn, Lock, CheckCircle2, UserCheck, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { activePersona, setActivePersona, addAlert } = useGlobalStore();
  const [selected, setSelected] = useState<UserPersona>(activePersona);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handlePersonaLogin = (p: UserPersona) => {
    setSelected(p);
    setIsLoggingIn(true);

    setTimeout(() => {
      setActivePersona(p);
      setIsLoggingIn(false);
      addAlert({
        id: `alert-auth-${Date.now()}`,
        type: 'SUCCESS',
        title: `Authenticated as ${p.name}`,
        message: `RBAC Role: ${p.role} with permissions [${p.permissions.join(', ')}].`,
        timestamp: 'Just now',
        source: 'EDGE_ROUTING'
      });
      router.push('/dashboard');
    }, 900);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-300 py-6">
      {/* Top Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-red/20 border border-cyber-red/40 text-cyber-red font-mono text-xs font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>ZERO-TRUST CLOUDFLARE ACCESS SSO</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white font-display">
          Persona Switch & Authentication
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 max-w-lg mx-auto">
          Switch between operational roles across executive mission control, logistics dispatch, merchant inventory, consumer shopping, and edge development.
        </p>
      </div>

      {/* Personas Grid */}
      <div className="space-y-4">
        {USER_PERSONAS.map((p) => {
          const isCurrent = activePersona.id === p.id;

          return (
            <div
              key={p.id}
              onClick={() => handlePersonaLogin(p)}
              className={`glass-panel p-5 rounded-2xl cursor-pointer border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isCurrent
                  ? 'border-cyber-red bg-surface-50 shadow-neon-red/30'
                  : 'border-border hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-4">
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="w-14 h-14 rounded-xl object-cover border border-white/20"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white font-display">{p.name}</span>
                    <span className="px-2 py-0.5 rounded bg-surface-200 text-cyber-cyan font-mono text-[10px] font-bold border border-white/5">
                      {p.role}
                    </span>
                  </div>
                  <div className="text-xs text-gray-300 font-mono">{p.title}</div>
                  <div className="text-[10px] text-gray-500 font-mono">
                    Permissions: {p.permissions.join(' • ')}
                  </div>
                </div>
              </div>

              <button
                disabled={isLoggingIn}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all ${
                  isCurrent
                    ? 'bg-cyber-red text-white shadow-neon-red'
                    : 'bg-surface-200 hover:bg-surface-50 text-gray-300 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>{isCurrent ? 'Active Persona' : 'Switch & Launch'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
