'use client';

import { useEffect } from 'react';
import { useGlobalStore } from '@/store/globalStore';
import { Order, Product } from '@/types';

const GLOBAL_CITIES = [
  { city: 'Tokyo', country: 'Japan', coords: [35.6762, 139.6503] as [number, number], hub: 'Tokyo Cyberport Aero-Spoke Hub' },
  { city: 'New York', country: 'USA', coords: [40.7128, -74.0060] as [number, number], hub: 'Los Angeles Pacific Express Gateway' },
  { city: 'London', country: 'United Kingdom', coords: [51.5074, -0.1278] as [number, number], hub: 'Frankfurt Central European Gateway' },
  { city: 'Singapore', country: 'Singapore', coords: [1.3521, 103.8198] as [number, number], hub: 'Singapore Straits ASEAN Hub' },
  { city: 'Dubai', country: 'UAE', coords: [25.2048, 55.2708] as [number, number], hub: 'Dubai Oasis Middle-East Hub' },
  { city: 'Paris', country: 'France', coords: [48.8566, 2.3522] as [number, number], hub: 'Frankfurt Central European Gateway' },
  { city: 'Sydney', country: 'Australia', coords: [-33.8688, 151.2093] as [number, number], hub: 'Singapore Straits ASEAN Hub' },
  { city: 'Seoul', country: 'South Korea', coords: [37.5665, 126.9780] as [number, number], hub: 'Tokyo Cyberport Aero-Spoke Hub' },
];

const BUYER_NAMES = [
  'Alex Rivera', 'Yuki Takahashi', 'Liam O’Connor', 'Amira Al-Mansoor', 'Chen Wei',
  'Sofia Rossi', 'Dmitry Ivanov', 'Chloe Dubois', 'Hans Mueller', 'Mei Ling'
];

export function useLiveSimulation(enabled: boolean = true) {
  const { addLiveOrder, products, updateProductStock, updateMetrics } = useGlobalStore();

  useEffect(() => {
    if (!enabled) return;

    const interval = setInterval(() => {
      // Pick random product
      const product = products[Math.floor(Math.random() * products.length)];
      if (!product) return;

      const randomCity = GLOBAL_CITIES[Math.floor(Math.random() * GLOBAL_CITIES.length)];
      const randomBuyer = BUYER_NAMES[Math.floor(Math.random() * BUYER_NAMES.length)];
      const quantity = Math.floor(Math.random() * 2) + 1;
      const orderTotal = product.price * quantity;

      const randomOrderId = `ORD-${Math.floor(10000 + Math.random() * 89999)}-D11`;
      const trackingNo = `D11-${Math.floor(1000 + Math.random() * 8999)}-${randomCity.country.slice(0, 2).toUpperCase()}`;

      const newOrder: Order = {
        id: randomOrderId,
        orderNumber: trackingNo,
        customerName: randomBuyer,
        customerCity: randomCity.city,
        customerCountry: randomCity.country,
        coordinates: randomCity.coords,
        items: [
          {
            productId: product.id,
            productName: product.name,
            price: product.price,
            quantity,
            image: product.image
          }
        ],
        subtotal: orderTotal,
        discount: product.discountPercentage > 30 ? 50 : 20,
        total: Math.max(10, orderTotal - (product.discountPercentage > 30 ? 50 : 20)),
        status: 'PROCESSING',
        createdAt: new Date().toISOString(),
        trackingNumber: trackingNo,
        originHub: product.originWarehouse,
        destinationHub: randomCity.hub,
        carrier: 'Double11 Smart Fast Express',
        priority: 'EXPEDITED'
      };

      addLiveOrder(newOrder);

      // Decrement stock occasionally
      if (product.stock > 1 && Math.random() > 0.4) {
        updateProductStock(product.id, product.stock - 1);
      }

      // Small jitter to live metrics
      updateMetrics({
        ordersPerSecond: Math.floor(12200 + (Math.random() * 800 - 400)),
        activeShoppersOnline: Math.floor(4850000 + (Math.random() * 20000 - 10000))
      });

    }, 3800);

    return () => clearInterval(interval);
  }, [enabled, products, addLiveOrder, updateProductStock, updateMetrics]);
}
