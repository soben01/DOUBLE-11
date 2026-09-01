'use client';

import React, { useState } from 'react';
import { useGlobalStore } from '@/store/globalStore';
import { formatCurrency } from '@/lib/utils';
import {
  ShieldAlert,
  PackageCheck,
  Edit,
  Save,
  Trash2,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Lock,
  Plus,
  RefreshCw
} from 'lucide-react';

export default function AdminPage() {
  const { products, updateProductStock, recentOrders, addAlert, currency } = useGlobalStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editStock, setEditStock] = useState<number>(0);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleEdit = (productId: string, currentStock: number) => {
    setEditingId(productId);
    setEditStock(currentStock);
  };

  const handleSaveStock = (productId: string) => {
    updateProductStock(productId, editStock);
    setEditingId(null);
    setSavedSuccess(true);
    addAlert({
      id: `alert-adm-${Date.now()}`,
      type: 'INFO',
      title: 'Merchant Inventory Updated',
      message: `Stock level updated to ${editStock} units for product ${productId}.`,
      timestamp: 'Just now',
      source: 'FLASH_SALE_ENGINE'
    });
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 font-mono text-[10px] font-bold">
              SUPER-ADMIN & MERCHANT CONSOLE
            </span>
            <span className="text-xs font-mono text-gray-400">RBAC LEVEL: HIGH</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
            Inventory & Order Operations
          </h1>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Inventory Synchronized across Edge Nodes</span>
          </div>
        )}
      </div>

      {/* Inventory Management Table */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white font-display">Product Inventory & Flash Stock</h3>
            <p className="text-xs font-mono text-gray-400">Manage real-time allocation and flash sale stock levels</p>
          </div>
          <span className="text-xs font-mono text-gray-400">Total Products: {products.length}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 uppercase text-[10px]">
                <th className="pb-3 pl-2">Product Name</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Warehouse Hub</th>
                <th className="pb-3">Sold Units</th>
                <th className="pb-3">Stock Available</th>
                <th className="pb-3 pr-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-300">
              {products.map((prod) => (
                <tr key={prod.id} className="hover:bg-surface-50 transition-colors">
                  <td className="py-3 pl-2 flex items-center gap-3">
                    <img src={prod.image} alt={prod.name} className="w-8 h-8 rounded-lg object-cover bg-surface-200" />
                    <div>
                      <div className="font-bold text-white max-w-xs truncate">{prod.name}</div>
                      <div className="text-[10px] text-gray-500">{prod.id}</div>
                    </div>
                  </td>
                  <td className="py-3 text-cyber-cyan">{prod.category}</td>
                  <td className="py-3 font-bold text-white">{formatCurrency(prod.price, currency)}</td>
                  <td className="py-3 text-gray-400">{prod.originWarehouse}</td>
                  <td className="py-3 text-cyber-gold font-bold">{prod.soldCount}</td>
                  <td className="py-3">
                    {editingId === prod.id ? (
                      <input
                        type="number"
                        value={editStock}
                        onChange={(e) => setEditStock(parseInt(e.target.value) || 0)}
                        className="w-20 bg-surface-200 border border-cyber-red rounded px-2 py-1 text-white font-mono"
                      />
                    ) : (
                      <span className={prod.stock < 30 ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
                        {prod.stock} Units
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-2 text-right">
                    {editingId === prod.id ? (
                      <button
                        onClick={() => handleSaveStock(prod.id)}
                        className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[11px] transition-colors"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(prod.id, prod.stock)}
                        className="px-3 py-1 rounded bg-surface-200 hover:bg-surface-50 text-gray-300 hover:text-white text-[11px] transition-colors"
                      >
                        Edit Stock
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Order Triage & Dispatch Table */}
      <div className="glass-panel p-6 rounded-3xl border border-border space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white font-display">Live Order Triage</h3>
            <p className="text-xs font-mono text-gray-400">Incoming Double 11 orders being fulfilled</p>
          </div>
          <span className="px-2.5 py-0.5 rounded bg-surface-200 text-xs font-mono text-emerald-400">
            AUTO-DISPATCH ACTIVE
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 uppercase text-[10px]">
                <th className="pb-3 pl-2">Order / Tracking</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Destination</th>
                <th className="pb-3">Total Amount</th>
                <th className="pb-3">Carrier</th>
                <th className="pb-3 pr-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-300">
              {recentOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-surface-50 transition-colors">
                  <td className="py-3 pl-2 font-bold text-white">
                    <div>{ord.orderNumber}</div>
                    <div className="text-[10px] text-gray-500 font-normal">{ord.id}</div>
                  </td>
                  <td className="py-3">{ord.customerName}</td>
                  <td className="py-3 text-cyber-cyan">{ord.customerCity}, {ord.customerCountry}</td>
                  <td className="py-3 font-bold text-cyber-red">{formatCurrency(ord.total, currency)}</td>
                  <td className="py-3 text-gray-400">{ord.carrier}</td>
                  <td className="py-3 pr-2 text-right">
                    <span className="px-2 py-0.5 rounded bg-cyber-cyan/20 border border-cyber-cyan/30 text-cyber-cyan text-[10px] font-bold">
                      {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
