import { create } from 'zustand';
import { Product, CartItem, Coupon, Order, LogisticsHub, ShipmentTracking, MetricSnapshot, SystemAlert, UserPersona } from '@/types';
import { INITIAL_PRODUCTS, INITIAL_COUPONS, LOGISTICS_HUBS, MOCK_SHIPMENTS, INITIAL_METRICS, INITIAL_ALERTS, USER_PERSONAS } from '@/services/mockData';

interface GlobalState {
  // Authentication & Persona
  activePersona: UserPersona;
  setActivePersona: (persona: UserPersona) => void;
  currency: 'USD' | 'CNY' | 'EUR';
  setCurrency: (currency: 'USD' | 'CNY' | 'EUR') => void;
  isAudioEnabled: boolean;
  toggleAudio: () => void;

  // E-Commerce
  products: Product[];
  cart: CartItem[];
  appliedCoupon: Coupon | null;
  coupons: Coupon[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clearCart: () => void;
  updateProductStock: (productId: string, newStock: number) => void;

  // Orders & Simulation
  recentOrders: Order[];
  addLiveOrder: (order: Order) => void;
  metrics: MetricSnapshot;
  updateMetrics: (delta: Partial<MetricSnapshot>) => void;
  alerts: SystemAlert[];
  addAlert: (alert: SystemAlert) => void;

  // Logistics & Hubs
  hubs: LogisticsHub[];
  updateHubCapacity: (hubId: string, delta: number) => void;
  
  // Tracking
  shipments: Record<string, ShipmentTracking>;
  selectedTrackingNumber: string;
  setSelectedTrackingNumber: (trackingNumber: string) => void;
  addShipmentEvent: (trackingNumber: string, eventText: string) => void;

  // UI state
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
  isNotificationDrawerOpen: boolean;
  setIsNotificationDrawerOpen: (open: boolean) => void;
}

export const useGlobalStore = create<GlobalState>((set, get) => ({
  activePersona: USER_PERSONAS[0],
  setActivePersona: (persona) => set({ activePersona: persona }),
  currency: 'USD',
  setCurrency: (currency) => set({ currency }),
  isAudioEnabled: true,
  toggleAudio: () => set((state) => ({ isAudioEnabled: !state.isAudioEnabled })),

  products: INITIAL_PRODUCTS,
  cart: [
    { product: INITIAL_PRODUCTS[0], quantity: 1 },
    { product: INITIAL_PRODUCTS[1], quantity: 2 }
  ],
  appliedCoupon: INITIAL_COUPONS[0],
  coupons: INITIAL_COUPONS,

  addToCart: (product, quantity = 1) => {
    set((state) => {
      const existing = state.cart.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
          isCartOpen: true
        };
      }
      return {
        cart: [...state.cart, { product, quantity }],
        isCartOpen: true
      };
    });
  },

  removeFromCart: (productId) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId)
    }));
  },

  updateCartQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    }));
  },

  applyCoupon: (code) => {
    const coupon = get().coupons.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (coupon) {
      set({ appliedCoupon: coupon });
      return true;
    }
    return false;
  },

  removeCoupon: () => set({ appliedCoupon: null }),
  clearCart: () => set({ cart: [], appliedCoupon: null }),

  updateProductStock: (productId, newStock) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, newStock) } : p
      )
    }));
  },

  recentOrders: [
    {
      id: 'ord-101',
      orderNumber: 'D11-8942-XF',
      customerName: 'Marcus Sterling',
      customerCity: 'San Francisco',
      customerCountry: 'USA',
      coordinates: [37.7749, -122.4194],
      items: [{ productId: 'prod-d11-01', productName: 'Quantum CyberPhone 16 Pro Max', price: 899, quantity: 1, image: INITIAL_PRODUCTS[0].image }],
      subtotal: 899,
      discount: 100,
      total: 799,
      status: 'IN_TRANSIT',
      createdAt: new Date().toISOString(),
      trackingNumber: 'D11-8942-XF',
      originHub: 'Shenzhen Super-Logistics Mega Hub',
      destinationHub: 'Los Angeles Pacific Express Gateway',
      carrier: 'Double11 Global Aero Express',
      priority: 'SUPER_PRIORITY'
    },
    {
      id: 'ord-102',
      orderNumber: 'D11-4401-EU',
      customerName: 'Klaus Schmidt',
      customerCity: 'Frankfurt',
      customerCountry: 'Germany',
      coordinates: [50.1109, 8.6821],
      items: [{ productId: 'prod-d11-03', productName: 'Titan RTX 5090 Liquid Cyber Gaming Rig', price: 3299, quantity: 1, image: INITIAL_PRODUCTS[2].image }],
      subtotal: 3299,
      discount: 100,
      total: 3199,
      status: 'IN_TRANSIT',
      createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
      trackingNumber: 'D11-4401-EU',
      originHub: 'Frankfurt Central European Gateway',
      destinationHub: 'Dubai Oasis Middle-East Hub',
      carrier: 'Euro-Eurasia Maglev Rail',
      priority: 'EXPEDITED'
    }
  ],

  addLiveOrder: (order) => {
    set((state) => ({
      recentOrders: [order, ...state.recentOrders.slice(0, 19)],
      metrics: {
        ...state.metrics,
        gmvTotal: state.metrics.gmvTotal + order.total,
        ordersCount: state.metrics.ordersCount + 1,
        ordersPerSecond: Math.floor(12000 + Math.random() * 1800),
        activeParcelsInTransit: state.metrics.activeParcelsInTransit + 1
      }
    }));
  },

  metrics: INITIAL_METRICS,
  updateMetrics: (delta) => set((state) => ({ metrics: { ...state.metrics, ...delta } })),

  alerts: INITIAL_ALERTS,
  addAlert: (alert) => set((state) => ({ alerts: [alert, ...state.alerts.slice(0, 14)] })),

  hubs: LOGISTICS_HUBS,
  updateHubCapacity: (hubId, delta) => {
    set((state) => ({
      hubs: state.hubs.map((h) =>
        h.id === hubId
          ? { ...h, capacityUtilization: Math.min(100, Math.max(10, h.capacityUtilization + delta)) }
          : h
      )
    }));
  },

  shipments: MOCK_SHIPMENTS,
  selectedTrackingNumber: 'D11-8942-XF',
  setSelectedTrackingNumber: (trackingNumber) => set({ selectedTrackingNumber: trackingNumber }),
  addShipmentEvent: (trackingNumber, eventText) => {
    set((state) => {
      const shipment = state.shipments[trackingNumber];
      if (!shipment) return state;
      const newEvent = {
        id: `evt-${Date.now()}`,
        timestamp: new Date().toISOString(),
        location: shipment.currentLocation.name,
        status: 'Realtime Telemetry Ping',
        description: eventText,
        carrierType: 'AIR_CARGO' as const,
        carrierId: 'D11-LIVE-EDGE',
        temperatureCelsius: 21.0,
        humidityPercentage: 45,
        speedKmh: 820,
        batteryLevel: 97
      };
      return {
        shipments: {
          ...state.shipments,
          [trackingNumber]: {
            ...shipment,
            events: [newEvent, ...shipment.events]
          }
        }
      };
    });
  },

  isCartOpen: false,
  setIsCartOpen: (open) => set({ isCartOpen: open }),
  isCommandPaletteOpen: false,
  setIsCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),
  isNotificationDrawerOpen: false,
  setIsNotificationDrawerOpen: (open) => set({ isNotificationDrawerOpen: open })
}));
