'use client';

import React, { useState } from 'react';
import { useGlobalStore } from '@/store/globalStore';
import { Product } from '@/types';
import { formatCurrency } from '@/lib/utils';
import {
  ShoppingBag,
  Flame,
  Tag,
  Zap,
  Check,
  Search,
  Filter,
  SlidersHorizontal,
  Star,
  Clock,
  Sparkles
} from 'lucide-react';

const CATEGORY_TABS = [
  { id: 'ALL', label: 'All Deals' },
  { id: 'ELECTRONICS', label: 'Smartphones & Drones' },
  { id: 'COMPUTING', label: 'RTX 5090 & Rigs' },
  { id: 'SMART_HOME', label: 'Robotics & Air Hub' },
  { id: 'WEARABLES', label: 'AR Glasses & Vision' },
  { id: 'LUXURY', label: 'Titanium Timepieces' },
];

export default function EcommercePage() {
  const { products, addToCart, currency, coupons, applyCoupon, appliedCoupon } = useGlobalStore();
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyVoucher = (code: string) => {
    applyCoupon(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 2500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Banner */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-red-950/50 via-surface-100 to-red-950/30 border border-cyber-red/30 relative overflow-hidden glass-panel">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-red/20 border border-cyber-red/40 text-cyber-red font-mono text-xs font-bold">
            <Flame className="w-3.5 h-3.5" />
            <span>OFFICIAL DOUBLE 11 GLOBAL MEGA STOREFRONT</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white font-display">
            Up to 50% Off Top Cyber & Computing Tech
          </h1>
          <p className="text-xs sm:text-sm text-gray-300">
            Direct-from-factory autonomous fulfillment. Instant flight allocation from Shenzhen, Tokyo, Frankfurt, and Los Angeles.
          </p>
        </div>
      </div>

      {/* Global Voucher Redemption Cards */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
          <Tag className="w-4 h-4 text-cyber-red" />
          <span>Double 11 Instant Vouchers (Click to Apply)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {coupons.map((coupon) => {
            const isApplied = appliedCoupon?.code === coupon.code;
            return (
              <div
                key={coupon.code}
                onClick={() => handleCopyVoucher(coupon.code)}
                className={`p-4 rounded-2xl cursor-pointer border transition-all flex items-center justify-between ${
                  isApplied
                    ? 'bg-cyber-red/20 border-cyber-red shadow-neon-red/30'
                    : 'bg-surface-50 border-white/10 hover:border-cyber-red/40'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-black text-xl text-white">${coupon.discountAmount} OFF</span>
                    <span className="px-1.5 py-0.2 rounded bg-surface-200 text-[10px] font-mono text-cyber-gold">
                      Min ${coupon.minimumSpend}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 font-mono mt-0.5">{coupon.name}</div>
                  <div className="text-[11px] font-mono text-cyber-cyan font-bold mt-1">{coupon.code}</div>
                </div>
                <button className="p-2 rounded-xl bg-surface-200 hover:bg-surface-50 text-white transition-colors">
                  {isApplied ? <Check className="w-4 h-4 text-emerald-400" /> : <Sparkles className="w-4 h-4 text-cyber-red" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all ${
                selectedCategory === tab.id
                  ? 'bg-cyber-red text-white font-bold shadow-neon-red'
                  : 'bg-surface-50 text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products & specs..."
            className="w-full bg-surface-50 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-gray-500 font-mono"
          />
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const stockPercent = Math.round((product.soldCount / product.totalStock) * 100);

          return (
            <div
              key={product.id}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-border p-5 flex flex-col justify-between"
            >
              <div>
                {/* Product Image Frame */}
                <div className="relative w-full h-52 rounded-xl overflow-hidden mb-4 bg-surface-200">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.discountPercentage > 0 && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-cyber-red font-mono text-xs font-black text-white shadow-neon-red">
                      -{product.discountPercentage}% OFF
                    </div>
                  )}
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-gray-300">
                    {product.originWarehouse.split(' ')[0]}
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-cyber-cyan text-[11px]">{product.category}</span>
                    <span className="text-cyber-gold font-bold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-cyber-gold" />
                      {product.rating} ({product.reviewsCount.toLocaleString()})
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">{product.name}</h3>
                  {product.chineseName && (
                    <p className="text-xs text-gray-400 font-sans">{product.chineseName}</p>
                  )}
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{product.description}</p>

                  {/* Specs Quick Matrix */}
                  <div className="p-2 rounded-lg bg-surface-200/60 border border-white/5 space-y-1 font-mono text-[11px]">
                    {Object.entries(product.specs).slice(0, 2).map(([key, val]) => (
                      <div key={key} className="flex justify-between text-gray-400">
                        <span>{key}:</span>
                        <span className="text-gray-200 font-medium">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Stock & Action */}
              <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
                {/* Stock Progress */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-cyber-red font-bold">Sold: {product.soldCount}</span>
                    <span className="text-gray-400">Only {product.stock} units left</span>
                  </div>
                  <div className="w-full bg-surface-200 h-2 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${stockPercent}%` }}
                      className="h-full bg-gradient-to-r from-amber-500 via-red-500 to-cyber-red rounded-full"
                    />
                  </div>
                </div>

                {/* Pricing & Add to Cart */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl font-black text-white font-display">
                      {formatCurrency(product.price, currency)}
                    </div>
                    <div className="text-xs text-gray-500 line-through font-mono">
                      ${product.originalPrice}
                    </div>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyber-red to-red-600 text-white font-bold text-xs shadow-neon-red hover:opacity-90 transition-all flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
