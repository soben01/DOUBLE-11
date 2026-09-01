'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useGlobalStore } from '@/store/globalStore';
import { formatCurrency, formatCompactNumber } from '@/lib/utils';
import { EDGE_NODES } from '@/services/mockData';
import { Order } from '@/types';
import StreamMetricChart from '@/components/charts/StreamMetricChart';
import CategoryDonutChart from '@/components/charts/CategoryDonutChart';
import LatencyBarChart from '@/components/charts/LatencyBarChart';
import GeoSalesHeatmap from '@/components/heatmaps/GeoSalesHeatmap';
import {
  Flame,
  Activity,
  Zap,
  Truck,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Server,
  Globe,
  Play,
  Pause,
  PlusCircle,
  Download,
  Search,
  Filter,
  Eye,
  X,
  Package,
  Plane,
  Clock,
  Compass,
  CheckCircle2,
  AlertTriangle,
  Radio,
  SlidersHorizontal,
  Info,
  ExternalLink,
  ShoppingBag,
  Sparkles,
  DollarSign
} from 'lucide-react';

type TabType = 'overview' | 'logistics' | 'edge' | 'products';

export default function DashboardPage() {
  const {
    metrics,
    currency,
    setCurrency,
    recentOrders,
    addLiveOrder,
    hubs,
    updateHubCapacity,
    products,
    addToCart,
    alerts,
    activePersona,
    setSelectedTrackingNumber
  } = useGlobalStore();

  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isLiveStreaming, setIsLiveStreaming] = useState(true);
  const [orderSearch, setOrderSearch] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<string>('ALL');
  const [inspectOrder, setInspectOrder] = useState<Order | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  // Quick Action: Inject a simulated high-value order
  const handleTriggerTestOrder = () => {
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    const randomHub = hubs[Math.floor(Math.random() * hubs.length)];
    const cities = [
      { city: 'Tokyo', country: 'Japan', coords: [35.6762, 139.6503] as [number, number] },
      { city: 'London', country: 'UK', coords: [51.5074, -0.1278] as [number, number] },
      { city: 'New York', country: 'USA', coords: [40.7128, -74.006] as [number, number] },
      { city: 'Shanghai', country: 'China', coords: [31.2304, 121.4737] as [number, number] },
      { city: 'Sydney', country: 'Australia', coords: [-33.8688, 151.2093] as [number, number] }
    ];
    const loc = cities[Math.floor(Math.random() * cities.length)];
    const orderId = `D11-${Math.floor(1000 + Math.random() * 9000)}-${loc.country.slice(0, 2).toUpperCase()}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderId,
      customerName: 'Verified VIP Buyer',
      customerCity: loc.city,
      customerCountry: loc.country,
      coordinates: loc.coords,
      items: [
        {
          productId: randomProduct.id,
          productName: randomProduct.name,
          price: randomProduct.price,
          quantity: 1,
          image: randomProduct.image
        }
      ],
      subtotal: randomProduct.price,
      discount: randomProduct.originalPrice ? randomProduct.originalPrice - randomProduct.price : 0,
      total: randomProduct.price,
      status: 'IN_TRANSIT',
      createdAt: new Date().toISOString(),
      trackingNumber: orderId,
      originHub: randomHub.name,
      destinationHub: `${loc.city} Regional Gateway`,
      carrier: 'Double11 Global Aero Express',
      priority: Math.random() > 0.5 ? 'SUPER_PRIORITY' : 'EXPEDITED'
    };

    addLiveOrder(newOrder);
    showToast(`⚡ Order ${orderId} placed: +${formatCurrency(newOrder.total, currency)} (${loc.city})`);
  };

  // Quick Action: Flash Surge
  const handleTriggerFlashSurge = () => {
    for (let i = 0; i < 3; i++) {
      setTimeout(() => handleTriggerTestOrder(), i * 150);
    }
    showToast('🚀 Flash surge simulated! Peak rate surged by +3,200 orders/sec.');
  };

  // Export Telemetry
  const handleExportTelemetry = () => {
    const data = {
      timestamp: new Date().toISOString(),
      metrics,
      activePersona,
      hubs: hubs.map((h) => ({ name: h.name, capacity: `${h.capacityUtilization}%`, inbound: h.inboundPerHour })),
      recentOrders: recentOrders.slice(0, 10)
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `double11-telemetry-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('📊 Telemetry JSON snapshot exported successfully.');
  };

  // Filtered orders
  const filteredOrders = useMemo(() => {
    return recentOrders.filter((order) => {
      const matchesSearch =
        order.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
        order.customerCity.toLowerCase().includes(orderSearch.toLowerCase()) ||
        order.customerCountry.toLowerCase().includes(orderSearch.toLowerCase()) ||
        order.items[0]?.productName.toLowerCase().includes(orderSearch.toLowerCase());
      const matchesPriority = selectedPriority === 'ALL' || order.priority === selectedPriority;
      return matchesSearch && matchesPriority;
    });
  }, [recentOrders, orderSearch, selectedPriority]);

  const totalInbound = hubs.reduce((sum, h) => sum + h.inboundPerHour, 0);
  const totalOutbound = hubs.reduce((sum, h) => sum + h.outboundPerHour, 0);
  const gmvTarget = 12500000000; // $12.5 Billion target
  const targetProgress = Math.min(100, Math.round((metrics.gmvTotal / gmvTarget) * 100));

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-12">
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface-50 border border-cyber-cyan/40 shadow-neon-cyan text-white text-sm font-sans animate-in slide-in-from-bottom-5 duration-200">
          <Sparkles className="w-5 h-5 text-cyber-cyan animate-spin" />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-gray-400 hover:text-white p-1 ml-2 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Banner & Control Deck */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 p-5 sm:p-6 rounded-3xl glass-panel border border-white/10 bg-gradient-to-r from-surface-100 via-surface-200 to-surface-100 shadow-xl">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyber-red/20 border border-cyber-red/40 text-cyber-red font-mono text-[10px] font-bold tracking-wider uppercase">
              DOUBLE 11 MISSION CONTROL
            </span>
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-500/30">
              <span className={`w-2 h-2 rounded-full bg-emerald-400 ${isLiveStreaming ? 'animate-ping' : ''}`} />
              {isLiveStreaming ? 'LIVE TELEMETRY STREAM' : 'STREAM PAUSED'}
            </span>
            <span className="text-xs font-mono text-gray-400 px-2 py-0.5 rounded-md bg-surface-200 border border-white/5">
              310+ Edge Colos
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Global Command & Telemetry Center
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Real-time multi-region oversight of GMV, autonomous AGV sorting, edge requests, and parcel logistics.
          </p>
        </div>

        {/* Quick Action Buttons & Currency Selector */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 xl:pt-0">
          {/* Currency Switcher */}
          <div className="flex items-center bg-surface-200/90 rounded-xl p-1 border border-white/10 text-xs font-mono">
            {(['USD', 'CNY', 'EUR'] as const).map((curr) => (
              <button
                key={curr}
                onClick={() => setCurrency(curr)}
                className={`px-2.5 py-1 rounded-lg transition-all font-bold ${
                  currency === curr
                    ? 'bg-cyber-red text-white shadow-neon-red'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {curr === 'USD' ? '$ USD' : curr === 'CNY' ? '¥ CNY' : '€ EUR'}
              </button>
            ))}
          </div>

          {/* Trigger Flash Surge */}
          <button
            onClick={handleTriggerFlashSurge}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyber-red/20 hover:bg-cyber-red/30 border border-cyber-red/40 text-cyber-red font-mono text-xs font-bold transition-all active:scale-95 shadow-neon-red"
            title="Simulate sudden flash sale rush"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Flash Surge</span>
          </button>

          {/* Place Test Order */}
          <button
            onClick={handleTriggerTestOrder}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyber-cyan/20 hover:bg-cyber-cyan/30 border border-cyber-cyan/40 text-cyber-cyan font-mono text-xs font-bold transition-all active:scale-95 shadow-neon-cyan"
            title="Generate random live customer transaction"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ Test Order</span>
          </button>

          {/* Export Telemetry */}
          <button
            onClick={handleExportTelemetry}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-50 hover:bg-surface-200 border border-white/10 text-gray-300 hover:text-white font-mono text-xs transition-all active:scale-95"
            title="Download JSON telemetry log"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Live Play/Pause */}
          <button
            onClick={() => {
              setIsLiveStreaming(!isLiveStreaming);
              showToast(isLiveStreaming ? '⏸ Telemetry stream paused' : '▶ Telemetry stream resumed');
            }}
            className={`p-2 rounded-xl border transition-all ${
              isLiveStreaming
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/30'
                : 'bg-amber-500/20 border-amber-500/40 text-amber-400 hover:bg-amber-500/30'
            }`}
            title={isLiveStreaming ? 'Pause Live Stream' : 'Resume Live Stream'}
          >
            {isLiveStreaming ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Navigation Tabs for Dashboard Views */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
        {[
          { id: 'overview', label: 'Executive Overview', icon: Activity, count: null },
          { id: 'logistics', label: 'Logistics & Fleet Hubs', icon: Truck, count: hubs.length },
          { id: 'edge', label: 'Cloudflare Edge Mesh', icon: Server, count: EDGE_NODES.length },
          { id: 'products', label: 'Flash Deals & Top Sellers', icon: ShoppingBag, count: products.length }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all ${
                isActive
                  ? 'bg-cyber-red text-white shadow-neon-red font-bold'
                  : 'bg-surface-100 text-gray-400 hover:text-white hover:bg-surface-200 border border-white/5'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                    isActive ? 'bg-black/30 text-white' : 'bg-surface-300 text-gray-400'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: EXECUTIVE OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total GMV */}
            <div className="glass-panel p-5 rounded-2xl border border-cyber-red/30 space-y-3 relative overflow-hidden bg-gradient-to-b from-red-950/20 to-surface-100">
              <div className="absolute top-0 right-0 p-4 text-cyber-red/15 pointer-events-none">
                <Flame className="w-14 h-14" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Live Festival GMV</span>
                <span className="text-[10px] font-mono text-cyber-red font-bold px-1.5 py-0.5 rounded bg-cyber-red/10 border border-cyber-red/30">
                  {targetProgress}% GOAL
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white font-display text-glow-red">
                {formatCurrency(metrics.gmvTotal, currency)}
              </div>
              {/* Target progress bar */}
              <div className="space-y-1">
                <div className="w-full bg-surface-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyber-red to-cyber-gold h-full rounded-full transition-all duration-500"
                    style={{ width: `${targetProgress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-mono text-gray-500">
                  <span>Start: $0</span>
                  <span className="text-emerald-400 font-bold">+24.8% YoY Surge</span>
                  <span>Goal: $12.5B</span>
                </div>
              </div>
            </div>

            {/* Orders Per Second */}
            <div className="glass-panel p-5 rounded-2xl border border-cyber-cyan/30 space-y-3 relative overflow-hidden bg-gradient-to-b from-cyan-950/20 to-surface-100">
              <div className="absolute top-0 right-0 p-4 text-cyber-cyan/15 pointer-events-none">
                <Zap className="w-14 h-14" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Peak OPS Run-Rate</span>
                <span className="text-[10px] font-mono text-cyber-cyan font-bold px-1.5 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/30">
                  EDGE LOCK
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white font-display text-glow-cyan">
                {metrics.ordersPerSecond.toLocaleString()}{' '}
                <span className="text-sm font-normal text-gray-400">ops</span>
              </div>
              <div className="space-y-1 text-xs font-mono text-cyber-cyan flex items-center justify-between">
                <span className="text-gray-400 text-[11px]">Anycast Latency: 0.8ms</span>
                <span className="text-emerald-400 font-bold">100% Lock Health</span>
              </div>
            </div>

            {/* Active In-Transit Parcels */}
            <div className="glass-panel p-5 rounded-2xl border border-cyber-gold/30 space-y-3 relative overflow-hidden bg-gradient-to-b from-amber-950/20 to-surface-100">
              <div className="absolute top-0 right-0 p-4 text-cyber-gold/15 pointer-events-none">
                <Truck className="w-14 h-14" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Parcels In Transit</span>
                <span className="text-[10px] font-mono text-cyber-gold font-bold px-1.5 py-0.5 rounded bg-cyber-gold/10 border border-cyber-gold/30">
                  GLOBAL MESH
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white font-display text-glow-gold">
                {formatCompactNumber(metrics.activeParcelsInTransit)}
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                <span>✈️ Air: 45%</span>
                <span>🚄 Rail: 30%</span>
                <span>🚚 AGV: 25%</span>
              </div>
            </div>

            {/* On-Time Rate */}
            <div className="glass-panel p-5 rounded-2xl border border-emerald-500/30 space-y-3 relative overflow-hidden bg-gradient-to-b from-emerald-950/20 to-surface-100">
              <div className="absolute top-0 right-0 p-4 text-emerald-500/15 pointer-events-none">
                <ShieldCheck className="w-14 h-14" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">On-Time SLA Delivery</span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                  AI ROUTING
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white font-display">
                {metrics.onTimeDeliveryRate}%
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-emerald-400">
                <span>Autonomous Rebalancing</span>
                <span className="text-gray-400">Zero Delays</span>
              </div>
            </div>
          </div>

          {/* Real-time Streaming Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StreamMetricChart
              title="REAL-TIME GMV FLOW ($M / SECOND)"
              color="#FF1E56"
              gradientId="gmvStreamGrad"
              baseValue={18.8}
              unit="$M/s"
            />
            <StreamMetricChart
              title="LOGISTICS SORTING PACKETS / SECOND"
              color="#00F0FF"
              gradientId="sortStreamGrad"
              baseValue={142.5}
              unit="k PKT/s"
            />
          </div>

          {/* Heatmap & Donut breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <GeoSalesHeatmap />
            </div>
            <div>
              <CategoryDonutChart />
            </div>
          </div>

          {/* Edge PoP Latency & Interactive Live Feed Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <LatencyBarChart />
            </div>

            {/* Interactive Live Global Order Stream */}
            <div className="lg:col-span-2 glass-panel rounded-2xl p-5 border border-border flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyber-red animate-ping" />
                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                    Live Global Order Stream
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-surface-200 text-cyber-cyan border border-white/5">
                    {filteredOrders.length} Recent
                  </span>
                </div>

                {/* Filter & Search */}
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search city, product..."
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      className="pl-8 pr-3 py-1.5 rounded-xl bg-surface-200/80 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan/50 w-36 sm:w-48 font-mono"
                    />
                  </div>
                  <select
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl bg-surface-200 border border-white/10 text-xs font-mono text-gray-300 focus:outline-none focus:border-cyber-cyan/50"
                  >
                    <option value="ALL">All Priority</option>
                    <option value="SUPER_PRIORITY">Super Priority</option>
                    <option value="EXPEDITED">Expedited</option>
                  </select>
                </div>
              </div>

              {/* Order Stream List */}
              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {filteredOrders.length === 0 ? (
                  <div className="p-8 text-center text-gray-400 text-xs font-mono">
                    No orders matching &quot;{orderSearch}&quot;. Click &quot;+ Test Order&quot; above to generate live traffic!
                  </div>
                ) : (
                  filteredOrders.map((order) => (
                    <div
                      key={order.id}
                      onClick={() => setInspectOrder(order)}
                      className="p-3 rounded-xl bg-surface-50 hover:bg-surface-200 border border-white/5 hover:border-cyber-cyan/40 flex items-center justify-between text-xs transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-lg bg-surface-200 border border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
                          {order.items[0]?.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={order.items[0].image}
                              alt={order.items[0].productName}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          ) : (
                            <Package className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                        <div className="space-y-0.5 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white truncate">{order.customerCity}, {order.customerCountry}</span>
                            <span className="px-1.5 py-0.2 rounded bg-surface-200 text-[9px] font-mono text-cyber-cyan flex-shrink-0">
                              {order.priority}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-gray-400 truncate max-w-[280px]">
                            {order.items[0]?.productName || 'Double 11 Package'}
                          </div>
                          <div className="text-[9px] font-mono text-gray-500">
                            Hub: {order.originHub}
                          </div>
                        </div>
                      </div>

                      <div className="text-right font-mono flex-shrink-0 pl-3">
                        <div className="font-bold text-cyber-red text-sm">
                          +{formatCurrency(order.total, currency)}
                        </div>
                        <div className="text-[10px] text-gray-400 flex items-center gap-1 justify-end">
                          <span>{order.trackingNumber}</span>
                          <Eye className="w-3 h-3 text-cyber-cyan group-hover:inline-block" />
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LOGISTICS & FLEET MATRIX */}
      {activeTab === 'logistics' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-surface-100 border border-white/10">
            <div>
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Truck className="w-5 h-5 text-cyber-gold" />
                Global Mega-Hubs & Sorting Center Throughput
              </h2>
              <p className="text-xs text-gray-400 font-mono">
                Total Inbound: {totalInbound.toLocaleString()} pkts/hr • Total Outbound: {totalOutbound.toLocaleString()} pkts/hr
              </p>
            </div>
            <Link
              href="/logistics"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyber-gold/20 hover:bg-cyber-gold/30 border border-cyber-gold/40 text-cyber-gold font-mono text-xs font-bold transition-all"
            >
              <span>Full Logistics Deck</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {hubs.map((hub) => (
              <div
                key={hub.id}
                className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyber-gold/40 space-y-4 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="px-2 py-0.5 rounded bg-surface-200 text-cyber-gold font-mono text-xs font-bold">
                      {hub.code}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1.5">{hub.name}</h3>
                    <span className="text-xs text-gray-400 font-mono">{hub.city}, {hub.country}</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      hub.status === 'OPTIMAL'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {hub.status}
                  </span>
                </div>

                {/* Capacity Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-gray-400">Warehouse Capacity</span>
                    <span className={`font-bold ${hub.capacityUtilization > 92 ? 'text-cyber-red' : 'text-emerald-400'}`}>
                      {hub.capacityUtilization}%
                    </span>
                  </div>
                  <div className="w-full bg-surface-200 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        hub.capacityUtilization > 92 ? 'bg-cyber-red' : 'bg-gradient-to-r from-cyber-cyan to-emerald-400'
                      }`}
                      style={{ width: `${hub.capacityUtilization}%` }}
                    />
                  </div>
                </div>

                {/* Micro Metrics Grid */}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-surface-200/60 p-3 rounded-xl border border-white/5">
                  <div>
                    <span className="text-gray-500 text-[10px] block">INBOUND / HR</span>
                    <span className="text-white font-bold">{hub.inboundPerHour.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">OUTBOUND / HR</span>
                    <span className="text-white font-bold">{hub.outboundPerHour.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">CARGO FLIGHTS</span>
                    <span className="text-cyber-cyan font-bold">✈️ {hub.activeAircrafts}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">DELIVERY DRONES</span>
                    <span className="text-cyber-gold font-bold">🚁 {hub.autonomousDrones}</span>
                  </div>
                </div>

                {/* Automation Badge & Control */}
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-gray-400">{hub.automationLevel}</span>
                  <button
                    onClick={() => {
                      updateHubCapacity(hub.id, hub.capacityUtilization > 90 ? -5 : 5);
                      showToast(`⚙️ Rebalanced autonomous dispatch for ${hub.name}`);
                    }}
                    className="px-2 py-1 rounded bg-surface-200 hover:bg-surface-300 text-cyber-cyan transition-colors"
                  >
                    Rebalance
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CLOUDFLARE EDGE MESH */}
      {activeTab === 'edge' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-surface-100 border border-white/10">
            <div>
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Server className="w-5 h-5 text-cyber-cyan" />
                Cloudflare Global Edge Mesh Telemetry
              </h2>
              <p className="text-xs text-gray-400 font-mono">
                310+ Global Edge Points of Presence • Anycast Smart Routing • Edge KV Flash Cache
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span>EDGE REDIS LOCK: 0.8ms</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EDGE_NODES.map((node) => (
              <div
                key={node.id}
                className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyber-cyan/40 space-y-4 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded bg-surface-200 text-cyber-cyan font-mono text-xs font-bold">
                      COLO: {node.colo}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1.5">{node.region}</h3>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      node.status === 'HEALTHY'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {node.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-surface-200/60 p-3 rounded-xl border border-white/5 text-center font-mono">
                  <div>
                    <span className="text-gray-500 text-[10px] block">LATENCY</span>
                    <span className="text-emerald-400 font-bold text-sm">{node.latencyMs} ms</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">THROUGHPUT</span>
                    <span className="text-white font-bold text-sm">{(node.throughputRps / 1000).toFixed(0)}k/s</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">CACHE HIT</span>
                    <span className="text-cyber-cyan font-bold text-sm">{node.cacheHitRatio}%</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-gray-400">
                    <span>Edge Worker Cache</span>
                    <span>{node.cacheHitRatio}%</span>
                  </div>
                  <div className="w-full bg-surface-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-cyber-cyan h-full rounded-full"
                      style={{ width: `${node.cacheHitRatio}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: FLASH DEALS & TOP SELLERS */}
      {activeTab === 'products' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-surface-100 border border-white/10">
            <div>
              <h2 className="text-lg font-bold text-white font-display flex items-center gap-2">
                <Flame className="w-5 h-5 text-cyber-red" />
                Live Double 11 Flash Sale Deals & Catalog
              </h2>
              <p className="text-xs text-gray-400 font-mono">
                Real-time stock depletion and live buyer velocity tracking
              </p>
            </div>
            <Link
              href="/ecommerce"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyber-red/20 hover:bg-cyber-red/30 border border-cyber-red/40 text-cyber-red font-mono text-xs font-bold transition-all"
            >
              <span>View Full Storefront</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const stockPercent = Math.round((product.stock / product.totalStock) * 100);
              return (
                <div
                  key={product.id}
                  className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-cyber-red/40 flex flex-col justify-between transition-all group"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-surface-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyber-red text-white text-[10px] font-mono font-bold shadow-neon-red">
                      <Flame className="w-3 h-3" />
                      <span>{product.discountPercentage}% OFF</span>
                    </div>
                    {product.tag && (
                      <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-surface-100/90 text-cyber-cyan text-[10px] font-mono border border-white/10">
                        {product.tag}
                      </div>
                    )}
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-white line-clamp-1">{product.name}</h3>
                      <p className="text-xs text-gray-400 font-mono line-clamp-2">{product.description}</p>
                    </div>

                    {/* Stock depletion bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-gray-400">Stock Remaining:</span>
                        <span className={`font-bold ${product.stock < 20 ? 'text-cyber-red' : 'text-emerald-400'}`}>
                          {product.stock} / {product.totalStock} left
                        </span>
                      </div>
                      <div className="w-full bg-surface-200 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            product.stock < 20 ? 'bg-cyber-red' : 'bg-gradient-to-r from-cyber-cyan to-emerald-400'
                          }`}
                          style={{ width: `${stockPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Price & Add to cart button */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div>
                        <div className="text-lg font-black text-white font-display text-cyber-red">
                          {formatCurrency(product.price, currency)}
                        </div>
                        {product.originalPrice && (
                          <div className="text-[10px] font-mono text-gray-500 line-through">
                            {formatCurrency(product.originalPrice, currency)}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          addToCart(product, 1);
                          showToast(`🛒 Added "${product.name}" to cart!`);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-cyber-red hover:bg-red-600 text-white font-mono text-xs font-bold transition-all shadow-neon-red flex items-center gap-1.5 active:scale-95"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Order Now</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* INSPECT ORDER MODAL */}
      {inspectOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="glass-panel w-full max-w-xl p-6 rounded-3xl border border-cyber-cyan/40 shadow-2xl space-y-5 bg-surface-100 relative">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan font-mono text-[10px] font-bold uppercase">
                  ORDER TELEMETRY INSPECTOR
                </span>
                <h3 className="text-xl font-bold text-white font-display">
                  Order #{inspectOrder.orderNumber}
                </h3>
                <span className="text-xs font-mono text-gray-400">
                  Tracking: {inspectOrder.trackingNumber}
                </span>
              </div>
              <button
                onClick={() => setInspectOrder(null)}
                className="p-2 rounded-full bg-surface-200 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Order item preview */}
            <div className="p-3.5 rounded-2xl bg-surface-200/70 border border-white/5 flex items-center gap-3">
              {inspectOrder.items[0]?.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={inspectOrder.items[0].image}
                  alt={inspectOrder.items[0].productName}
                  className="w-14 h-14 rounded-xl object-cover border border-white/10"
                />
              )}
              <div className="space-y-0.5 flex-1 min-w-0">
                <h4 className="text-sm font-bold text-white truncate">
                  {inspectOrder.items[0]?.productName}
                </h4>
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                  <span>Qty: {inspectOrder.items[0]?.quantity || 1}</span>
                  <span>•</span>
                  <span className="text-cyber-red font-bold">
                    Total: {formatCurrency(inspectOrder.total, currency)}
                  </span>
                </div>
              </div>
            </div>

            {/* Routing Details */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-surface-50 border border-white/5">
                <span className="text-gray-500 text-[10px] block">ORIGIN MEGA HUB</span>
                <span className="text-white font-bold">{inspectOrder.originHub}</span>
              </div>
              <div className="p-3 rounded-xl bg-surface-50 border border-white/5">
                <span className="text-gray-500 text-[10px] block">DESTINATION</span>
                <span className="text-white font-bold">
                  {inspectOrder.customerCity}, {inspectOrder.customerCountry}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-surface-50 border border-white/5">
                <span className="text-gray-500 text-[10px] block">CARRIER FLEET</span>
                <span className="text-cyber-cyan font-bold">{inspectOrder.carrier}</span>
              </div>
              <div className="p-3 rounded-xl bg-surface-50 border border-white/5">
                <span className="text-gray-500 text-[10px] block">PRIORITY TIER</span>
                <span className="text-cyber-gold font-bold">{inspectOrder.priority}</span>
              </div>
            </div>

            {/* Direct track link */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setInspectOrder(null)}
                className="px-4 py-2 rounded-xl bg-surface-200 text-gray-300 font-mono text-xs hover:bg-surface-300 transition-colors"
              >
                Close
              </button>
              <Link
                href="/tracking"
                onClick={() => {
                  setSelectedTrackingNumber(inspectOrder.trackingNumber);
                  setInspectOrder(null);
                }}
                className="px-4 py-2 rounded-xl bg-cyber-cyan hover:bg-cyan-400 text-black font-mono text-xs font-bold transition-all shadow-neon-cyan flex items-center gap-1.5"
              >
                <Compass className="w-4 h-4" />
                <span>Track Live on Satellite Map</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
