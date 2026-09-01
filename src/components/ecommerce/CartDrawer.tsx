'use client';

import React, { useState } from 'react';
import { useGlobalStore } from '@/store/globalStore';
import { formatCurrency } from '@/lib/utils';
import { X, Trash2, Plus, Minus, Tag, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import CheckoutModal from './CheckoutModal';

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    currency
  } = useGlobalStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const grandTotal = Math.max(0, subtotal - discount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput.trim());
    if (success) {
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError('Invalid voucher code. Try D11-GLOBAL-100 or D11-CYBER-50');
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in">
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <div className="w-screen max-w-md bg-surface-100 border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl glass-panel">
            {/* Drawer Top */}
            <div className="flex flex-col h-[calc(100vh-16rem)]">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-base text-white">Double 11 Flash Cart</span>
                  <span className="px-2 py-0.5 rounded-full bg-cyber-red/20 text-cyber-red font-mono text-xs font-bold">
                    {cart.reduce((sum, i) => sum + i.quantity, 0)} Items
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-surface-50 text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Free Express Shipping Banner */}
              <div className="my-3 p-2.5 rounded-xl bg-gradient-to-r from-emerald-950/40 to-surface-50 border border-emerald-500/20 flex items-center gap-2 text-xs text-emerald-400 font-mono">
                <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>Double 11 VIP: Instant Air-Cargo Dispatch Unlocked</span>
              </div>

              {/* Cart Item List */}
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center flex-1 text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-surface-50 flex items-center justify-center text-gray-500 mb-3">
                    🛒
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">Your Cart is Empty</h4>
                  <p className="text-xs text-gray-400">Explore Double 11 flash deals and add high-tech gear.</p>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-3 rounded-xl bg-surface-50 border border-white/5 flex items-center gap-3"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-14 rounded-lg object-cover bg-surface-200 border border-white/10"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                        <div className="text-[11px] font-mono text-cyber-red font-bold mt-0.5">
                          {formatCurrency(item.product.price, currency)}
                          <span className="text-gray-500 line-through text-[10px] ml-1.5 font-normal">
                            ${item.product.originalPrice}
                          </span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center bg-surface-200 border border-white/10 rounded-lg p-0.5">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 hover:text-white text-gray-400"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 font-mono text-xs font-bold text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 hover:text-white text-gray-400"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1 text-gray-500 hover:text-red-400 ml-auto transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Checkout & Voucher Section */}
            {cart.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-3">
                {/* Voucher Application Form */}
                <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Voucher Code (e.g. D11-GLOBAL-100)"
                        className="w-full bg-surface-50 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs font-mono text-white placeholder-gray-500 uppercase"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-xl bg-surface-50 hover:bg-surface-200 border border-white/10 text-xs font-mono font-bold text-white transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-[10px] text-red-400 font-mono">{couponError}</p>}
                </form>

                {/* Active Coupon Badge */}
                {appliedCoupon && (
                  <div className="flex items-center justify-between p-2 rounded-lg bg-cyber-red/10 border border-cyber-red/30 text-xs">
                    <div className="flex items-center gap-1.5 text-cyber-red font-mono font-bold">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{appliedCoupon.code} (-${appliedCoupon.discountAmount})</span>
                    </div>
                    <button onClick={removeCoupon} className="text-gray-400 hover:text-white text-xs">
                      Remove
                    </button>
                  </div>
                )}

                {/* Financial Summary */}
                <div className="space-y-1.5 text-xs font-mono pt-1">
                  <div className="flex justify-between text-gray-400">
                    <span>Cart Subtotal</span>
                    <span className="text-white font-bold">{formatCurrency(subtotal, currency)}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-cyber-red">
                      <span>Double 11 Voucher Savings</span>
                      <span className="font-bold">-{formatCurrency(discount, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-emerald-400">
                    <span>Autonomous Drone Shipping</span>
                    <span className="font-bold">FREE (D11 Promo)</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/5 font-display">
                    <span>Total Amount</span>
                    <span className="text-lg text-cyber-red font-display text-glow-red">
                      {formatCurrency(grandTotal, currency)}
                    </span>
                  </div>
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyber-red via-red-500 to-cyber-gold text-white font-bold text-sm flex items-center justify-center gap-2 shadow-neon-red hover:opacity-95 transition-all"
                >
                  <span>Proceed to Lightning Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isCheckoutOpen && (
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          totalAmount={grandTotal}
        />
      )}
    </>
  );
}
