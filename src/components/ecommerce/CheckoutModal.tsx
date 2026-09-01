'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGlobalStore } from '@/store/globalStore';
import { formatCurrency } from '@/lib/utils';
import { ShieldCheck, CreditCard, CheckCircle2, Lock, Sparkles, X, ArrowRight } from 'lucide-react';

export default function CheckoutModal({
  isOpen,
  onClose,
  totalAmount
}: {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
}) {
  const router = useRouter();
  const { clearCart, currency, addLiveOrder, setSelectedTrackingNumber } = useGlobalStore();
  const [step, setStep] = useState<'DETAILS' | 'PROCESSING' | 'SUCCESS'>('DETAILS');
  const [shippingDetails, setShippingDetails] = useState({
    name: 'Sophia Patel',
    email: 'sophia.vip@double11.internal',
    address: '450 Cyber Way, Suite 880',
    city: 'San Francisco',
    country: 'United States',
    paymentMethod: 'APPLE_PAY'
  });
  const [orderInfo, setOrderInfo] = useState<{ orderId: string; trackingNo: string } | null>(null);

  if (!isOpen) return null;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('PROCESSING');

    setTimeout(() => {
      const generatedOrderId = `ORD-${Math.floor(10000 + Math.random() * 89999)}-D11`;
      const generatedTracking = `D11-${Math.floor(1000 + Math.random() * 8999)}-US`;

      const newOrder = {
        id: generatedOrderId,
        orderNumber: generatedTracking,
        customerName: shippingDetails.name,
        customerCity: shippingDetails.city,
        customerCountry: shippingDetails.country,
        coordinates: [37.7749, -122.4194] as [number, number],
        items: [],
        subtotal: totalAmount,
        discount: 50,
        total: totalAmount,
        status: 'PAID' as const,
        createdAt: new Date().toISOString(),
        trackingNumber: generatedTracking,
        originHub: 'Shenzhen Super-Logistics Mega Hub',
        destinationHub: 'Los Angeles Pacific Express Gateway',
        carrier: 'Double11 Global Aero Express',
        priority: 'SUPER_PRIORITY' as const
      };

      addLiveOrder(newOrder);
      setOrderInfo({ orderId: generatedOrderId, trackingNo: generatedTracking });
      clearCart();
      setStep('SUCCESS');
    }, 1800);
  };

  const handleGoToTracking = () => {
    if (orderInfo) {
      setSelectedTrackingNumber(orderInfo.trackingNo);
    }
    onClose();
    router.push('/tracking');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-lg bg-surface-100 border border-white/15 rounded-2xl shadow-2xl p-6 relative glass-panel">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-surface-50"
        >
          <X className="w-4 h-4" />
        </button>

        {step === 'DETAILS' && (
          <form onSubmit={handleSubmitOrder} className="space-y-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <div className="p-2 rounded-xl bg-cyber-red/20 text-cyber-red">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-display">Double 11 Encrypted Checkout</h3>
                <p className="text-xs font-mono text-gray-400">Zero-Trust Secured with Cloudflare Turnstile</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-mono text-gray-400 uppercase">Recipient Full Name</label>
                <input
                  type="text"
                  required
                  value={shippingDetails.name}
                  onChange={(e) => setShippingDetails({ ...shippingDetails, name: e.target.value })}
                  className="w-full bg-surface-50 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={shippingDetails.email}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, email: e.target.value })}
                    className="w-full bg-surface-50 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase">Destination City</label>
                  <input
                    type="text"
                    required
                    value={shippingDetails.city}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                    className="w-full bg-surface-50 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-gray-400 uppercase">Street Address</label>
                <input
                  type="text"
                  required
                  value={shippingDetails.address}
                  onChange={(e) => setShippingDetails({ ...shippingDetails, address: e.target.value })}
                  className="w-full bg-surface-50 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[11px] font-mono text-gray-400 uppercase">Select Payment Rail</label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {['APPLE_PAY', 'ALIPAY_GLOBAL', 'CRYPTO_USDC'].map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setShippingDetails({ ...shippingDetails, paymentMethod: m })}
                      className={`p-2 rounded-xl text-xs font-mono font-bold border transition-all ${
                        shippingDetails.paymentMethod === m
                          ? 'bg-cyber-red/20 border-cyber-red text-white'
                          : 'bg-surface-50 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {m.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-surface-50 border border-white/5 flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400">Total Chargeable Amount:</span>
              <span className="text-base font-bold text-cyber-red font-display">
                {formatCurrency(totalAmount, currency)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyber-red via-red-500 to-cyber-gold text-white font-bold text-sm flex items-center justify-center gap-2 shadow-neon-red hover:opacity-95 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Authorize & Lock Flash Inventory</span>
            </button>
          </form>
        )}

        {step === 'PROCESSING' && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full border-4 border-cyber-red border-t-transparent animate-spin flex items-center justify-center" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">Cryptographic Lock in Progress...</h3>
              <p className="text-xs font-mono text-gray-400">Allocating stock on Redis cluster & dispatching AGV picking queue.</p>
            </div>
          </div>
        )}

        {step === 'SUCCESS' && orderInfo && (
          <div className="py-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                PAYMENT CONFIRMED
              </span>
              <h3 className="text-lg font-black text-white font-display">Double 11 Flash Order Dispatched!</h3>
              <p className="text-xs text-gray-400 max-w-sm">
                Your order is verified. The AGV automated picking unit is preparing your parcel for immediate cargo flight loading.
              </p>
            </div>

            <div className="w-full p-3.5 rounded-xl bg-surface-50 border border-white/10 font-mono text-xs space-y-1.5 text-left">
              <div className="flex justify-between">
                <span className="text-gray-400">Order Reference:</span>
                <span className="text-white font-bold">{orderInfo.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Tracking Code:</span>
                <span className="text-cyber-cyan font-bold">{orderInfo.trackingNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Carrier:</span>
                <span className="text-white">Double11 Global Aero Express</span>
              </div>
            </div>

            <button
              onClick={handleGoToTracking}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-neon-cyan hover:opacity-95 transition-all"
            >
              <span>Track Live Parcel & Sensor Telemetry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
