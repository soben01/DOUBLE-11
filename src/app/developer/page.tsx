'use client';

import React, { useState } from 'react';
import {
  Code2,
  Terminal,
  Send,
  Copy,
  Check,
  CheckCircle2,
  Zap,
  Key,
  ShieldCheck,
  Globe2,
  Layers,
  Sparkles
} from 'lucide-react';

const ENDPOINTS = [
  {
    method: 'GET',
    path: '/api/v1/tracking/{trackingNumber}',
    description: 'Get real-time parcel telemetry, live GPS coordinates, and milestone events.',
    response: {
      trackingNumber: "D11-8942-XF",
      status: "IN_TRANSIT",
      location: "Trans-Pacific Flight Apex-77",
      sensors: { temperature: 20.4, humidity: 42, speed: 890, battery: 98 },
      eta: "Tomorrow, 08:30 AM PST"
    }
  },
  {
    method: 'POST',
    path: '/api/v1/orders/flash-lock',
    description: 'Atomically acquire flash sale inventory lock with Redis token bucket on Cloudflare Workers.',
    response: {
      success: true,
      lockToken: "lock_d11_98a72bdf",
      expiresInSeconds: 300,
      productId: "prod-d11-01",
      remainingStock: 41
    }
  },
  {
    method: 'GET',
    path: '/api/v1/logistics/hubs',
    description: 'List all 6 global distribution hubs and live AGV sorting capacity.',
    response: {
      totalHubs: 6,
      globalCapacityUtilization: "91.8%",
      activeAircrafts: 190,
      autonomousDrones: 1305
    }
  }
];

export default function DeveloperPage() {
  const [selectedEndpoint, setSelectedEndpoint] = useState(ENDPOINTS[0]);
  const [activeSdkLanguage, setActiveSdkLanguage] = useState<'TypeScript' | 'Python' | 'Go' | 'cURL'>('TypeScript');
  const [webhookUrl, setWebhookUrl] = useState('https://webhook.site/double11-test');
  const [webhookStatus, setWebhookStatus] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const getCodeSnippet = () => {
    if (activeSdkLanguage === 'TypeScript') {
      return `import { Double11Client } from '@double11/api-sdk';

const client = new Double11Client({
  apiKey: process.env.DOUBLE11_API_KEY,
  edgeRegion: 'global-anycast'
});

// Fetch Real-time Telemetry
const telemetry = await client.tracking.getTelemetry('${selectedEndpoint.path.includes('tracking') ? 'D11-8942-XF' : 'D11-4401-EU'}');
console.log(telemetry.sensors);`;
    }
    if (activeSdkLanguage === 'Python') {
      return `from double11 import Double11Client

client = Double11Client(
    api_key="d11_live_sec_994208",
    endpoint="https://api.double11.internal"
)

response = client.tracking.get("D11-8942-XF")
print(f"Status: {response.status}, Speed: {response.sensors.speed} km/h")`;
    }
    if (activeSdkLanguage === 'Go') {
      return `package main

import (
	"context"
	"fmt"
	"github.com/soben01/double11-sdk-go/v1"
)

func main() {
	client := double11.NewClient("d11_live_sec_994208")
	telemetry, err := client.Tracking.Get(context.Background(), "D11-8942-XF")
	if err != nil {
		panic(err)
	}
	fmt.Printf("Parcel Status: %s\\n", telemetry.Status)
}`;
    }
    return `curl -X ${selectedEndpoint.method} "https://api.double11.internal${selectedEndpoint.path.replace('{trackingNumber}', 'D11-8942-XF')}" \\
  -H "Authorization: Bearer d11_live_sec_994208" \\
  -H "Content-Type: application/json"`;
  };

  const handleTestWebhook = () => {
    setWebhookStatus('Sending Webhook event to Cloudflare Edge...');
    setTimeout(() => {
      setWebhookStatus('HTTP 200 OK: Event delivered in 14ms.');
    }, 900);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCodeSnippet());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-mono text-[10px] font-bold">
              OPENAPI SPEC 3.1 & SDKS
            </span>
            <span className="text-xs font-mono text-gray-400">EDGE NATIVE RUNTIME</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
            Developer Ecosystem & APIs
          </h1>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-surface-50 border border-white/10 text-white flex items-center gap-1.5">
            <Key className="w-3.5 h-3.5 text-cyber-gold" />
            <span>API KEY: d11_live_sec_••••9942</span>
          </span>
        </div>
      </div>

      {/* Interactive REST API Explorer */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white font-display">REST API Explorer</h3>
            <p className="text-xs font-mono text-gray-400">Execute test calls against simulated Cloudflare edge workers</p>
          </div>
          <span className="text-xs font-mono text-cyber-cyan">BASE: https://api.double11.internal</span>
        </div>

        {/* Endpoints List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ENDPOINTS.map((ep) => (
            <button
              key={ep.path}
              onClick={() => setSelectedEndpoint(ep)}
              className={`p-3 rounded-xl text-left border font-mono transition-all ${
                selectedEndpoint.path === ep.path
                  ? 'bg-cyber-cyan/15 border-cyber-cyan shadow-neon-cyan/30'
                  : 'bg-surface-50 border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                  ep.method === 'GET' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {ep.method}
                </span>
                <span className="text-xs font-bold text-white truncate">{ep.path.split('/')[3]}</span>
              </div>
              <p className="text-[11px] text-gray-400 line-clamp-2 font-sans">{ep.description}</p>
            </button>
          ))}
        </div>

        {/* Endpoint Detail & JSON Preview */}
        <div className="p-4 rounded-2xl bg-surface-200/80 border border-white/5 space-y-3 font-mono">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                {selectedEndpoint.method}
              </span>
              <span className="text-xs text-white font-bold">{selectedEndpoint.path}</span>
            </div>
            <span className="text-[11px] text-emerald-400">200 OK (11ms)</span>
          </div>

          <pre className="p-3.5 rounded-xl bg-surface-100 text-xs text-cyber-cyan overflow-x-auto border border-white/5">
            {JSON.stringify(selectedEndpoint.response, null, 2)}
          </pre>
        </div>
      </div>

      {/* Multi-Language SDK Snippets */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-white font-display">Client SDK Code Generator</h3>
            <p className="text-xs font-mono text-gray-400">Auto-generated type-safe SDK bindings</p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            {(['TypeScript', 'Python', 'Go', 'cURL'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveSdkLanguage(lang)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeSdkLanguage === lang
                    ? 'bg-cyber-cyan text-black font-bold'
                    : 'bg-surface-50 text-gray-400 hover:text-white border border-white/5'
                }`}
              >
                {lang}
              </button>
            ))}
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg bg-surface-50 hover:bg-surface-200 text-gray-300 hover:text-white border border-white/10 ml-2 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <pre className="p-4 rounded-2xl bg-surface-200/90 text-xs font-mono text-gray-200 border border-white/10 overflow-x-auto leading-relaxed">
          {getCodeSnippet()}
        </pre>
      </div>

      {/* Real-time Webhook Tester */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-4">
        <div className="flex items-center gap-2">
          <Send className="w-4 h-4 text-cyber-purple" />
          <h3 className="text-sm font-bold text-white font-display">Live Webhook Dispatcher</h3>
        </div>
        <p className="text-xs text-gray-400 font-mono">
          Simulate real-time Double 11 order & shipment event webhooks to your endpoint
        </p>

        <div className="flex gap-2">
          <input
            type="url"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            className="flex-1 bg-surface-50 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white"
          />
          <button
            onClick={handleTestWebhook}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyber-purple to-indigo-600 text-white font-bold text-xs font-mono shadow-lg hover:opacity-90 transition-all flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Test Event</span>
          </button>
        </div>

        {webhookStatus && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{webhookStatus}</span>
          </div>
        )}
      </div>
    </div>
  );
}
