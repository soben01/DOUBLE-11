import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: 'USD' | 'CNY' | 'EUR' = 'USD'): string {
  if (currency === 'CNY') {
    return `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (currency === 'EUR') {
    return `€${amount.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatCompactNumber(num: number): string {
  if (num >= 1_000_000_000) {
    return `${(num / 1_000_000_000).toFixed(2)}B`;
  }
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(2)}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1)}k`;
  }
  return num.toString();
}

export function formatDate(isoString: string): string {
  const d = new Date(isoString);
  return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + 
    ' UTC';
}

export function getStatusColor(status: string): { bg: string; text: string; border: string; glow: string } {
  switch (status) {
    case 'DELIVERED':
    case 'OPTIMAL':
    case 'HEALTHY':
    case 'SUCCESS':
      return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30', glow: 'shadow-[0_0_12px_rgba(16,185,129,0.3)]' };
    case 'IN_TRANSIT':
    case 'OUT_FOR_DELIVERY':
    case 'SURGING':
    case 'INFO':
      return { bg: 'bg-cyber-cyan/10', text: 'text-cyber-cyan', border: 'border-cyber-cyan/30', glow: 'shadow-[0_0_12px_rgba(0,240,255,0.3)]' };
    case 'HIGH_LOAD':
    case 'PROCESSING':
    case 'CUSTOMS_CLEARED':
    case 'WARNING':
      return { bg: 'bg-cyber-amber/10', text: 'text-cyber-amber', border: 'border-cyber-amber/30', glow: 'shadow-[0_0_12px_rgba(255,184,0,0.3)]' };
    case 'CONGESTED':
    case 'MAINTENANCE':
    case 'DEGRADED':
    case 'CRITICAL':
    case 'PENDING':
    default:
      return { bg: 'bg-cyber-red/10', text: 'text-cyber-red', border: 'border-cyber-red/30', glow: 'shadow-[0_0_12px_rgba(255,30,86,0.3)]' };
  }
}
