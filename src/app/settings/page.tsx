'use client';

import React, { useState } from 'react';
import { useGlobalStore } from '@/store/globalStore';
import {
  Globe,
  Cloud,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Volume2,
  VolumeX,
  Zap,
  Lock,
  RefreshCw,
  Server,
  Terminal
} from 'lucide-react';

export default function SettingsPage() {
  const { isAudioEnabled, toggleAudio, currency, setCurrency, addAlert } = useGlobalStore();
  const [customDomain, setCustomDomain] = useState('double11.global');
  const [sslMode, setSslMode] = useState<'FULL_STRICT' | 'FULL' | 'FLEXIBLE'>('FULL_STRICT');
  const [botDefense, setBotDefense] = useState(true);
  const [edgeCacheTtl, setEdgeCacheTtl] = useState('86400');
  const [copiedDns, setCopiedDns] = useState(false);
  const [isVerifyingDomain, setIsVerifyingDomain] = useState(false);
  const [domainVerified, setDomainVerified] = useState(true);

  const handleVerifyDns = () => {
    setIsVerifyingDomain(true);
    setTimeout(() => {
      setIsVerifyingDomain(false);
      setDomainVerified(true);
      addAlert({
        id: `alert-dns-${Date.now()}`,
        type: 'SUCCESS',
        title: 'Cloudflare DNS Records Verified',
        message: `Custom domain ${customDomain} successfully routed to Cloudflare Anycast edge with Full (Strict) SSL.`,
        timestamp: 'Just now',
        source: 'SECURITY_WAF'
      });
    }, 1200);
  };

  const handleCopyDns = () => {
    navigator.clipboard.writeText(`CNAME @ -> double11-portal.pages.dev (Proxied)\nCNAME www -> double11-portal.pages.dev (Proxied)`);
    setCopiedDns(true);
    setTimeout(() => setCopiedDns(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan font-mono text-[10px] font-bold">
              EDGE ARCHITECTURE CONFIG
            </span>
            <span className="text-xs font-mono text-gray-400">CLOUDFLARE PAGES & WORKERS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
            Cloudflare Hosting & Domain Settings
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>EDGE WORKERS DEPLOYED</span>
          </span>
        </div>
      </div>

      {/* Cloudflare Custom Domain Setup */}
      <div className="glass-panel p-6 rounded-3xl border border-cyber-cyan/30 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyber-cyan/20 text-cyber-cyan">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-display">Custom Domain Hosting Setup</h3>
              <p className="text-xs font-mono text-gray-400">Attach and verify your custom apex domain on Cloudflare Anycast</p>
            </div>
          </div>
          <button
            onClick={handleCopyDns}
            className="px-3.5 py-2 rounded-xl bg-surface-50 hover:bg-surface-200 border border-white/10 text-xs font-mono text-white flex items-center gap-1.5 transition-colors"
          >
            {copiedDns ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copiedDns ? 'Copied DNS' : 'Copy DNS Records'}</span>
          </button>
        </div>

        {/* Domain Input & Verification */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2">
            <label className="text-[11px] font-mono text-gray-400 uppercase">Configured Production Domain</label>
            <input
              type="text"
              value={customDomain}
              onChange={(e) => setCustomDomain(e.target.value)}
              placeholder="e.g. double11.global or shop.yourdomain.com"
              className="w-full bg-surface-50 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white mt-1"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleVerifyDns}
              disabled={isVerifyingDomain}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-600 text-white font-bold text-xs font-mono shadow-neon-cyan hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isVerifyingDomain ? 'animate-spin' : ''}`} />
              <span>{isVerifyingDomain ? 'Verifying Anycast...' : 'Verify DNS Propagation'}</span>
            </button>
          </div>
        </div>

        {/* DNS Table */}
        <div className="p-4 rounded-2xl bg-surface-200/90 border border-white/5 space-y-3 font-mono text-xs">
          <div className="text-[10px] uppercase text-gray-400 font-bold">Recommended Cloudflare DNS Records</div>
          <div className="space-y-2">
            <div className="p-2.5 rounded-xl bg-surface-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-white/5">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-surface-200 font-bold text-cyber-gold text-[10px]">CNAME</span>
                <span className="text-white font-bold">@ (Root)</span>
                <span className="text-gray-400">→</span>
                <span className="text-cyber-cyan">double11-portal.pages.dev</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 text-[10px] font-bold">PROXIED (Orange Cloud)</span>
                <span className="text-emerald-400">Active</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-surface-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-white/5">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-surface-200 font-bold text-cyber-gold text-[10px]">CNAME</span>
                <span className="text-white font-bold">www</span>
                <span className="text-gray-400">→</span>
                <span className="text-cyber-cyan">double11-portal.pages.dev</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 text-[10px] font-bold">PROXIED (Orange Cloud)</span>
                <span className="text-emerald-400">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SSL/TLS & Edge Security Configuration */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white font-display">Edge Security & Encryption</h3>
            <p className="text-xs font-mono text-gray-400">Cloudflare SSL/TLS encryption mode and automated bot defense</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { id: 'FULL_STRICT', label: 'Full (Strict)', desc: 'End-to-end encrypted with valid origin cert' },
            { id: 'FULL', label: 'Full', desc: 'Encrypts end-to-end with self-signed origin' },
            { id: 'FLEXIBLE', label: 'Flexible', desc: 'Encrypts browser to Cloudflare edge only' }
          ].map((mode) => (
            <div
              key={mode.id}
              onClick={() => setSslMode(mode.id as any)}
              className={`p-4 rounded-2xl cursor-pointer border font-mono transition-all ${
                sslMode === mode.id
                  ? 'bg-emerald-500/20 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                  : 'bg-surface-50 border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-white">{mode.label}</span>
                {sslMode === mode.id && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              </div>
              <p className="text-[10px] text-gray-400 font-sans">{mode.desc}</p>
            </div>
          ))}
        </div>

        {/* Turnstile Bot Defense Toggle */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-50 border border-white/5">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyber-cyan" />
              <span>Cloudflare Turnstile Managed Challenge</span>
            </div>
            <p className="text-[11px] text-gray-400 font-mono">
              Frictionless CAPTCHA replacement for flash checkout anti-scalping
            </p>
          </div>
          <button
            onClick={() => setBotDefense(!botDefense)}
            className={`w-12 h-6 rounded-full transition-colors p-0.5 ${botDefense ? 'bg-cyber-cyan' : 'bg-surface-200'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${botDefense ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>

      {/* User Preferences (Sound, Currency) */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyber-gold/20 text-cyber-gold">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white font-display">Experience Preferences</h3>
            <p className="text-xs font-mono text-gray-400">Audio feedback, sound effects and currency display</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-surface-50 border border-white/5 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white">Audio & Haptic Effects</div>
              <div className="text-[10px] text-gray-400 font-mono">SFX on flash orders & sensor pings</div>
            </div>
            <button
              onClick={toggleAudio}
              className={`p-2.5 rounded-xl border transition-colors ${
                isAudioEnabled ? 'bg-cyber-red/20 border-cyber-red text-white' : 'bg-surface-200 border-white/10 text-gray-500'
              }`}
            >
              {isAudioEnabled ? <Volume2 className="w-5 h-5 text-cyber-red" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-surface-50 border border-white/5 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white">Display Currency</div>
              <div className="text-[10px] text-gray-400 font-mono">Live FX conversion</div>
            </div>
            <div className="flex items-center gap-1 font-mono text-xs">
              {(['USD', 'CNY', 'EUR'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    currency === c ? 'bg-cyber-red text-white' : 'bg-surface-200 text-gray-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
