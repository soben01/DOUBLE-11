export type Role = 'EXECUTIVE' | 'LOGISTICS_DIRECTOR' | 'MERCHANT' | 'CONSUMER' | 'DEVELOPER';

export interface UserPersona {
  id: string;
  name: string;
  role: Role;
  title: string;
  avatar: string;
  badge: string;
  permissions: string[];
}

export interface Product {
  id: string;
  name: string;
  chineseName?: string;
  category: 'ELECTRONICS' | 'COMPUTING' | 'SMART_HOME' | 'WEARABLES' | 'FASHION' | 'LUXURY';
  tag: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  stock: number;
  totalStock: number;
  soldCount: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  specs: Record<string, string>;
  isFlashDeal: boolean;
  flashSaleEndsAt: string;
  originWarehouse: string;
  fastShipping: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Coupon {
  code: string;
  name: string;
  discountAmount: number;
  minimumSpend: number;
  categoryLimit?: string;
  expiryDate: string;
}

export type OrderStatus = 'PENDING' | 'PAID' | 'PROCESSING' | 'DISPATCHED' | 'IN_TRANSIT' | 'CUSTOMS_CLEARED' | 'OUT_FOR_DELIVERY' | 'DELIVERED';

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerCity: string;
  customerCountry: string;
  coordinates: [number, number]; // [lat, lng]
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  trackingNumber: string;
  originHub: string;
  destinationHub: string;
  carrier: string;
  priority: 'STANDARD' | 'EXPEDITED' | 'DRONE_EXPRESS' | 'SUPER_PRIORITY';
}

export interface LogisticsHub {
  id: string;
  code: string;
  name: string;
  city: string;
  country: string;
  coordinates: [number, number]; // [lat, lng]
  capacityUtilization: number; // 0 - 100%
  packagesInHub: number;
  inboundPerHour: number;
  outboundPerHour: number;
  status: 'OPTIMAL' | 'HIGH_LOAD' | 'CONGESTED' | 'MAINTENANCE';
  activeAircrafts: number;
  activeTrucks: number;
  autonomousDrones: number;
  automationLevel: string;
}

export interface TelemetryEvent {
  id: string;
  timestamp: string;
  location: string;
  status: string;
  description: string;
  carrierType: 'AIR_CARGO' | 'HIGH_SPEED_RAIL' | 'SMART_CONTAINER' | 'AUTONOMOUS_DRONE' | 'GROUND_EXPRESS';
  carrierId: string;
  temperatureCelsius: number;
  humidityPercentage: number;
  speedKmh: number;
  batteryLevel: number;
  altitudeMeters?: number;
}

export interface ShipmentTracking {
  trackingNumber: string;
  orderId: string;
  origin: {
    hubName: string;
    city: string;
    country: string;
    coordinates: [number, number];
  };
  destination: {
    hubName: string;
    city: string;
    country: string;
    coordinates: [number, number];
  };
  currentLocation: {
    name: string;
    coordinates: [number, number];
  };
  carrier: string;
  carrierLogo?: string;
  serviceType: string;
  estimatedDelivery: string;
  status: OrderStatus;
  progressPercent: number;
  currentSensorData: {
    temperature: number;
    humidity: number;
    speed: number;
    battery: number;
    gForce: number;
  };
  milestones: {
    title: string;
    time: string;
    location: string;
    completed: boolean;
    active: boolean;
    icon: string;
  }[];
  events: TelemetryEvent[];
}

export interface EdgeNode {
  id: string;
  region: string;
  colo: string; // Cloudflare airport code e.g. NRT, FRA, LAX, SIN
  latencyMs: number;
  throughputRps: number;
  cacheHitRatio: number;
  status: 'HEALTHY' | 'SURGING' | 'DEGRADED';
}

export interface MetricSnapshot {
  gmvTotal: number;
  gmvPreviousYear: number;
  ordersCount: number;
  ordersPerSecond: number;
  activeParcelsInTransit: number;
  onTimeDeliveryRate: number;
  activeShoppersOnline: number;
  globalEdgeCacheHitRate: number;
  paymentGatewaySuccessRate: number;
  serverClusterHealth: number;
}

export interface SystemAlert {
  id: string;
  type: 'INFO' | 'WARNING' | 'CRITICAL' | 'SUCCESS';
  title: string;
  message: string;
  timestamp: string;
  source: 'EDGE_ROUTING' | 'LOGISTICS_DISPATCH' | 'FLASH_SALE_ENGINE' | 'PAYMENT_GATEWAY' | 'SECURITY_WAF';
}
