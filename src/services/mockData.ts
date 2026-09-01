import { Product, LogisticsHub, ShipmentTracking, EdgeNode, MetricSnapshot, SystemAlert, UserPersona, Coupon } from '@/types';

export const USER_PERSONAS: UserPersona[] = [
  {
    id: 'persona-1',
    name: 'Linus Vance',
    role: 'EXECUTIVE',
    title: 'Global Supply & GMV Director',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    badge: 'HQ Level 5',
    permissions: ['VIEW_ALL', 'SYSTEM_OVERRIDE', 'BUDGET_CONTROL', 'KILL_SWITCH']
  },
  {
    id: 'persona-2',
    name: 'Aisha Tanaka',
    role: 'LOGISTICS_DIRECTOR',
    title: 'Chief Fleet & Hub Commander',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    badge: 'Logistics Commander',
    permissions: ['ROUTE_DISPATCH', 'HUB_REBALANCE', 'TELEMETRY_CONTROL']
  },
  {
    id: 'persona-3',
    name: 'Marcus Chen',
    role: 'MERCHANT',
    title: 'Apex CyberTech Storefront Lead',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    badge: 'Top Tier Merchant',
    permissions: ['PRODUCT_EDIT', 'FLASH_SALE_MANAGE', 'INVENTORY_ALLOCATION']
  },
  {
    id: 'persona-4',
    name: 'Elena Rostova',
    role: 'DEVELOPER',
    title: 'Cloudflare Edge Systems Architect',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    badge: 'Edge Core Dev',
    permissions: ['API_MANAGE', 'WAF_RULES', 'WEBHOOK_CONFIG', 'EDGE_WORKERS']
  },
  {
    id: 'persona-5',
    name: 'Sophia Patel',
    role: 'CONSUMER',
    title: 'Double 11 VIP Shopper',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    badge: 'Diamond VIP',
    permissions: ['BUY_NOW', 'TRACK_PARCELS', 'REDEEM_VOUCHERS']
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-d11-01',
    name: 'Quantum CyberPhone 16 Pro Max (Double11 Edition)',
    chineseName: '双11限量版 量子超级旗舰手机',
    category: 'ELECTRONICS',
    tag: 'MEGA DEAL',
    price: 899,
    originalPrice: 1399,
    discountPercentage: 36,
    stock: 42,
    totalStock: 500,
    soldCount: 458,
    rating: 4.96,
    reviewsCount: 18420,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80',
    description: 'Powered by 2nm Quantum Neural NPU, 240Hz Micro-OLED Holographic display, satellite instant telemetry & 15-minute ultra-charge.',
    specs: {
      'Processor': 'Quantum Octa-Core 4.2GHz',
      'Display': '6.9" 240Hz Pro-XDR Micro-OLED',
      'Battery': '6500mAh Solid State + 120W Wireless',
      'Telemetry': 'Integrated Cloudflare Edge Mesh'
    },
    isFlashDeal: true,
    flashSaleEndsAt: new Date(Date.now() + 3600 * 1000 * 4).toISOString(),
    originWarehouse: 'Shenzhen Mega-Hub 01',
    fastShipping: true
  },
  {
    id: 'prod-d11-02',
    name: 'Neural-Sync AR Smart Vision Glasses X',
    chineseName: '神经光感 增强现实智能眼镜',
    category: 'WEARABLES',
    tag: 'HOT',
    price: 449,
    originalPrice: 799,
    discountPercentage: 44,
    stock: 128,
    totalStock: 800,
    soldCount: 672,
    rating: 4.89,
    reviewsCount: 9240,
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&auto=format&fit=crop&q=80',
    description: 'Ultra-lightweight titanium frame with dual 4K micro-displays, real-time multilingual AI sub-titling, and spatial audio wave emitters.',
    specs: {
      'Optics': 'Dual 4K Micro-LED 1200 nits',
      'Weight': '54 grams Titanium Alloy',
      'Connectivity': 'WiFi 7 + Ultra-Low Latency BT 5.4',
      'AI': 'On-device Realtime Translation Engine'
    },
    isFlashDeal: true,
    flashSaleEndsAt: new Date(Date.now() + 3600 * 1000 * 6).toISOString(),
    originWarehouse: 'Tokyo Cyberport JP-01',
    fastShipping: true
  },
  {
    id: 'prod-d11-03',
    name: 'Titan RTX 5090 Liquid Cyber Gaming Rig',
    chineseName: '极限水冷液金 电竞主机旗舰',
    category: 'COMPUTING',
    tag: 'FLAGSHIP',
    price: 3299,
    originalPrice: 4599,
    discountPercentage: 28,
    stock: 19,
    totalStock: 100,
    soldCount: 81,
    rating: 4.98,
    reviewsCount: 3120,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80',
    description: 'Liquid nitrogen cold-plate cooling, 32GB GDDR7, PCIe Gen 6 SSD array, custom Double 11 obsidian RGB chassis.',
    specs: {
      'GPU': 'RTX 5090 OC 32GB GDDR7',
      'CPU': 'Intel i9-15900KS 24-Core 6.4GHz',
      'RAM': '128GB DDR5 8000MHz RGB',
      'Storage': '8TB NVMe Gen5 (14,000 MB/s)'
    },
    isFlashDeal: true,
    flashSaleEndsAt: new Date(Date.now() + 3600 * 1000 * 2).toISOString(),
    originWarehouse: 'Frankfurt Aero-Spoke DE-03',
    fastShipping: true
  },
  {
    id: 'prod-d11-04',
    name: 'AeroDrone Falcon-9 Autonomous 8K Delivery Drone',
    chineseName: '猎鹰全自主 8K空运巡航无人机',
    category: 'ELECTRONICS',
    tag: 'INNOVATION',
    price: 1199,
    originalPrice: 1899,
    discountPercentage: 37,
    stock: 64,
    totalStock: 300,
    soldCount: 236,
    rating: 4.92,
    reviewsCount: 5410,
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&auto=format&fit=crop&q=80',
    description: 'Triple-redundant GPS + LiDAR obstacle bypass, 12km flight radius, 8K 60fps gimbal camera, 5kg cargo bay attachment.',
    specs: {
      'Flight Time': '52 Minutes per Smart Battery',
      'Range': '15km Range with O3 Pro Link',
      'Sensor': '1-inch CMOS 8K 60fps HDR',
      'Safety': 'Omnidirectional 360° LiDAR'
    },
    isFlashDeal: false,
    flashSaleEndsAt: '',
    originWarehouse: 'Shenzhen Mega-Hub 01',
    fastShipping: true
  },
  {
    id: 'prod-d11-05',
    name: 'SmartMatrix AI Cybernetic Home Purification Hub',
    chineseName: '矩阵生态 全屋智能空气净化中枢',
    category: 'SMART_HOME',
    tag: 'BESTSELLER',
    price: 299,
    originalPrice: 499,
    discountPercentage: 40,
    stock: 210,
    totalStock: 1200,
    soldCount: 990,
    rating: 4.87,
    reviewsCount: 14200,
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600&auto=format&fit=crop&q=80',
    description: 'HEPA 14 medical-grade filtration with negative ion plasma generator, VOC sensory matrix, Matter & HomeKit edge sync.',
    specs: {
      'CADR': '1100 m³/h Clean Air Rate',
      'Coverage': 'Up to 160 m² (1720 sq ft)',
      'Noise': 'Ultra-quiet 18.2 dB sleep mode',
      'Connectivity': 'Matter over Thread + WiFi'
    },
    isFlashDeal: true,
    flashSaleEndsAt: new Date(Date.now() + 3600 * 1000 * 8).toISOString(),
    originWarehouse: 'Los Angeles Gateway US-04',
    fastShipping: true
  },
  {
    id: 'prod-d11-06',
    name: 'Obsidian Chrono-Tech Diamond Edition Smartwatch',
    chineseName: '黑曜石钛金 双时区智能腕表',
    category: 'LUXURY',
    tag: 'LIMITED',
    price: 799,
    originalPrice: 1299,
    discountPercentage: 38,
    stock: 15,
    totalStock: 80,
    soldCount: 65,
    rating: 4.95,
    reviewsCount: 2890,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    description: 'Hand-polished grade 5 aerospace titanium with sapphire crystal lens, ECG cardiac monitoring, 21-day battery endurance.',
    specs: {
      'Case': 'Grade 5 Titanium & DLC Coating',
      'Glass': 'Sapphire Crystal (Mohs Hardness 9)',
      'Waterproof': '10 ATM (100m Submersible)',
      'Sensors': 'Medical ECG, SpO2, Skin Temp'
    },
    isFlashDeal: true,
    flashSaleEndsAt: new Date(Date.now() + 3600 * 1000 * 3).toISOString(),
    originWarehouse: 'Dubai Oasis DXB-05',
    fastShipping: true
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'D11-GLOBAL-100',
    name: 'Double 11 Global Super Voucher',
    discountAmount: 100,
    minimumSpend: 500,
    expiryDate: '2026-11-12T23:59:59Z'
  },
  {
    code: 'D11-CYBER-50',
    name: 'Cyber Flash Deal Discount',
    discountAmount: 50,
    minimumSpend: 250,
    expiryDate: '2026-11-12T23:59:59Z'
  },
  {
    code: 'D11-VIP-20',
    name: 'VIP Direct Instant Rebate',
    discountAmount: 20,
    minimumSpend: 80,
    expiryDate: '2026-11-12T23:59:59Z'
  }
];

export const LOGISTICS_HUBS: LogisticsHub[] = [
  {
    id: 'hub-sz',
    code: 'SZX-01',
    name: 'Shenzhen Super-Logistics Mega Hub',
    city: 'Shenzhen',
    country: 'China',
    coordinates: [22.5431, 114.0579],
    capacityUtilization: 94.2,
    packagesInHub: 4820100,
    inboundPerHour: 284000,
    outboundPerHour: 310000,
    status: 'OPTIMAL',
    activeAircrafts: 48,
    activeTrucks: 1850,
    autonomousDrones: 420,
    automationLevel: '99.4% Automated AGV'
  },
  {
    id: 'hub-nrt',
    code: 'NRT-02',
    name: 'Tokyo Cyberport Aero-Spoke Hub',
    city: 'Tokyo',
    country: 'Japan',
    coordinates: [35.6762, 139.6503],
    capacityUtilization: 88.5,
    packagesInHub: 2150000,
    inboundPerHour: 142000,
    outboundPerHour: 156000,
    status: 'OPTIMAL',
    activeAircrafts: 24,
    activeTrucks: 820,
    autonomousDrones: 180,
    automationLevel: '98.1% Robotic Sorting'
  },
  {
    id: 'hub-fra',
    code: 'FRA-03',
    name: 'Frankfurt Central European Gateway',
    city: 'Frankfurt',
    country: 'Germany',
    coordinates: [50.1109, 8.6821],
    capacityUtilization: 96.8,
    packagesInHub: 3410000,
    inboundPerHour: 210000,
    outboundPerHour: 198000,
    status: 'HIGH_LOAD',
    activeAircrafts: 36,
    activeTrucks: 1200,
    autonomousDrones: 95,
    automationLevel: '97.6% Automated Conveyor'
  },
  {
    id: 'hub-lax',
    code: 'LAX-04',
    name: 'Los Angeles Pacific Express Gateway',
    city: 'Los Angeles',
    country: 'United States',
    coordinates: [34.0522, -118.2437],
    capacityUtilization: 91.4,
    packagesInHub: 3950000,
    inboundPerHour: 245000,
    outboundPerHour: 260000,
    status: 'OPTIMAL',
    activeAircrafts: 42,
    activeTrucks: 1650,
    autonomousDrones: 260,
    automationLevel: '98.8% AI Matrix'
  },
  {
    id: 'hub-dxb',
    code: 'DXB-05',
    name: 'Dubai Oasis Middle-East Hub',
    city: 'Dubai',
    country: 'United Arab Emirates',
    coordinates: [25.2048, 55.2708],
    capacityUtilization: 82.1,
    packagesInHub: 1640000,
    inboundPerHour: 98000,
    outboundPerHour: 104000,
    status: 'OPTIMAL',
    activeAircrafts: 18,
    activeTrucks: 540,
    autonomousDrones: 140,
    automationLevel: '99.0% Smart High-Bay'
  },
  {
    id: 'hub-sin',
    code: 'SIN-06',
    name: 'Singapore Straits ASEAN Hub',
    city: 'Singapore',
    country: 'Singapore',
    coordinates: [1.3521, 103.8198],
    capacityUtilization: 86.7,
    packagesInHub: 1980000,
    inboundPerHour: 124000,
    outboundPerHour: 138000,
    status: 'OPTIMAL',
    activeAircrafts: 22,
    activeTrucks: 670,
    autonomousDrones: 210,
    automationLevel: '98.5% Automated'
  }
];

export const MOCK_SHIPMENTS: Record<string, ShipmentTracking> = {
  'D11-8942-XF': {
    trackingNumber: 'D11-8942-XF',
    orderId: 'ORD-98214-D11',
    origin: {
      hubName: 'Shenzhen Super-Logistics Mega Hub',
      city: 'Shenzhen',
      country: 'China',
      coordinates: [22.5431, 114.0579]
    },
    destination: {
      hubName: 'Los Angeles Pacific Express Gateway',
      city: 'Los Angeles',
      country: 'United States',
      coordinates: [34.0522, -118.2437]
    },
    currentLocation: {
      name: 'Trans-Pacific Flight Apex-77 (Altitude 38,000ft)',
      coordinates: [31.2, 175.4]
    },
    carrier: 'Double11 Global Aero Express',
    carrierLogo: '✈️',
    serviceType: 'Next-Day Intercontinental Drone+Air Flight',
    estimatedDelivery: 'Tomorrow, 08:30 AM PST',
    status: 'IN_TRANSIT',
    progressPercent: 68,
    currentSensorData: {
      temperature: 20.4,
      humidity: 42,
      speed: 890,
      battery: 98,
      gForce: 1.02
    },
    milestones: [
      {
        title: 'Order Verified & Locked on Blockchain',
        time: 'Today 00:04:12 UTC',
        location: 'Shenzhen Digital Vault',
        completed: true,
        active: false,
        icon: 'check'
      },
      {
        title: 'Automated AGV Picking & Smart Label Generated',
        time: 'Today 00:28:40 UTC',
        location: 'Shenzhen Mega-Hub 01 (Bay 42)',
        completed: true,
        active: false,
        icon: 'package'
      },
      {
        title: 'Customs Edge Pre-Cleared via Cloudflare Zero Trust',
        time: 'Today 01:15:00 UTC',
        location: 'SZX International Aero Port',
        completed: true,
        active: false,
        icon: 'shield'
      },
      {
        title: 'Loaded onto Boeing 777-F Cargo Flight D11-77',
        time: 'Today 02:40:00 UTC',
        location: 'In Flight - Pacific Ocean Corridor',
        completed: true,
        active: true,
        icon: 'plane'
      },
      {
        title: 'Arrival at LAX Super-Hub & Autonomous Drone Sort',
        time: 'Estimated Today 18:00 UTC',
        location: 'Los Angeles Gateway US-04',
        completed: false,
        active: false,
        icon: 'building'
      },
      {
        title: 'Final Mile Autonomous Delivery to Doorstep',
        time: 'Estimated Tomorrow 08:30 AM PST',
        location: 'Delivery Address - Beverly Hills, CA',
        completed: false,
        active: false,
        icon: 'home'
      }
    ],
    events: [
      {
        id: 'evt-01',
        timestamp: '2026-11-11T02:40:00Z',
        location: 'Trans-Pacific Route WP-18',
        status: 'Cruising at 38,000 ft',
        description: 'Telemetry sensor report: cargo compartment climate stabilized at 20.4°C.',
        carrierType: 'AIR_CARGO',
        carrierId: 'D11-AERO-777',
        temperatureCelsius: 20.4,
        humidityPercentage: 42,
        speedKmh: 890,
        batteryLevel: 98,
        altitudeMeters: 11580
      },
      {
        id: 'evt-02',
        timestamp: '2026-11-11T01:15:00Z',
        location: 'SZX Gateway Terminal',
        status: 'Customs Edge Decryption Verified',
        description: 'Biometric and cryptographic manifest verified by customs AI engine.',
        carrierType: 'GROUND_EXPRESS',
        carrierId: 'AGV-UNIT-409',
        temperatureCelsius: 22.1,
        humidityPercentage: 48,
        speedKmh: 24,
        batteryLevel: 99
      }
    ]
  },
  'D11-4401-EU': {
    trackingNumber: 'D11-4401-EU',
    orderId: 'ORD-71932-D11',
    origin: {
      hubName: 'Frankfurt Central European Gateway',
      city: 'Frankfurt',
      country: 'Germany',
      coordinates: [50.1109, 8.6821]
    },
    destination: {
      hubName: 'Dubai Oasis Middle-East Hub',
      city: 'Dubai',
      country: 'United Arab Emirates',
      coordinates: [25.2048, 55.2708]
    },
    currentLocation: {
      name: 'Bosphorus High-Speed Cargo Rail (Speed 320 km/h)',
      coordinates: [41.0082, 28.9784]
    },
    carrier: 'Euro-Eurasia High Speed Maglev Rail',
    carrierLogo: '🚄',
    serviceType: 'Zero-Emission Green High-Speed Freight',
    estimatedDelivery: 'Today, 22:00 UTC',
    status: 'IN_TRANSIT',
    progressPercent: 45,
    currentSensorData: {
      temperature: 18.2,
      humidity: 50,
      speed: 320,
      battery: 100,
      gForce: 1.01
    },
    milestones: [
      {
        title: 'Dispatched from Frankfurt Smart Warehouse',
        time: 'Today 04:10:00 UTC',
        location: 'Frankfurt Central Hub',
        completed: true,
        active: false,
        icon: 'package'
      },
      {
        title: 'Transcontinental Rail Manifest Sealed',
        time: 'Today 06:30:00 UTC',
        location: 'Munich Rail Terminal',
        completed: true,
        active: false,
        icon: 'shield'
      },
      {
        title: 'Crossing Eurasian Transit Corridor',
        time: 'Today 11:20:00 UTC',
        location: 'Bosphorus Rail Bridge',
        completed: true,
        active: true,
        icon: 'plane'
      },
      {
        title: 'Arrival at Dubai Hub & Local Courier Handover',
        time: 'Estimated Today 22:00 UTC',
        location: 'Dubai Oasis DXB-05',
        completed: false,
        active: false,
        icon: 'home'
      }
    ],
    events: [
      {
        id: 'evt-11',
        timestamp: '2026-11-11T11:20:00Z',
        location: 'Bosphorus Rail WP-04',
        status: 'Rail Transit Optimal',
        description: 'Maglev speed constant at 320 km/h. Zero vibration alerts.',
        carrierType: 'HIGH_SPEED_RAIL',
        carrierId: 'MAGLEV-EE-09',
        temperatureCelsius: 18.2,
        humidityPercentage: 50,
        speedKmh: 320,
        batteryLevel: 100
      }
    ]
  },
  'D11-9923-AP': {
    trackingNumber: 'D11-9923-AP',
    orderId: 'ORD-11048-D11',
    origin: {
      hubName: 'Tokyo Cyberport Aero-Spoke Hub',
      city: 'Tokyo',
      country: 'Japan',
      coordinates: [35.6762, 139.6503]
    },
    destination: {
      hubName: 'Singapore Straits ASEAN Hub',
      city: 'Singapore',
      country: 'Singapore',
      coordinates: [1.3521, 103.8198]
    },
    currentLocation: {
      name: 'South China Sea Smart Container Vessel D11-Horizon',
      coordinates: [14.5995, 115.8]
    },
    carrier: 'Pacific Straits Maritime Express',
    carrierLogo: '🚢',
    serviceType: 'Smart Smart-Container Fast Freight',
    estimatedDelivery: 'Nov 12, 14:00 SGT',
    status: 'IN_TRANSIT',
    progressPercent: 82,
    currentSensorData: {
      temperature: 23.5,
      humidity: 55,
      speed: 48,
      battery: 95,
      gForce: 1.05
    },
    milestones: [
      {
        title: 'Container Packaged in Tokyo Port',
        time: 'Yesterday 14:00 UTC',
        location: 'Tokyo Cyberport JP-01',
        completed: true,
        active: false,
        icon: 'package'
      },
      {
        title: 'Maritime Autonomous Navigation Active',
        time: 'Today 08:00 UTC',
        location: 'Straits Transit Node',
        completed: true,
        active: true,
        icon: 'plane'
      },
      {
        title: 'Docking & Smart Drone Unload at Singapore Hub',
        time: 'Estimated Nov 12, 14:00 SGT',
        location: 'Singapore Straits Hub',
        completed: false,
        active: false,
        icon: 'home'
      }
    ],
    events: []
  }
};

export const EDGE_NODES: EdgeNode[] = [
  { id: 'edge-1', region: 'Asia-Pacific (Tokyo)', colo: 'NRT', latencyMs: 8, throughputRps: 184500, cacheHitRatio: 99.4, status: 'HEALTHY' },
  { id: 'edge-2', region: 'Greater China (Hong Kong)', colo: 'HKG', latencyMs: 6, throughputRps: 298000, cacheHitRatio: 99.8, status: 'HEALTHY' },
  { id: 'edge-3', region: 'North America (Los Angeles)', colo: 'LAX', latencyMs: 12, throughputRps: 162000, cacheHitRatio: 98.9, status: 'HEALTHY' },
  { id: 'edge-4', region: 'Europe West (Frankfurt)', colo: 'FRA', latencyMs: 14, throughputRps: 142000, cacheHitRatio: 99.1, status: 'HEALTHY' },
  { id: 'edge-5', region: 'Middle East (Dubai)', colo: 'DXB', latencyMs: 19, throughputRps: 84000, cacheHitRatio: 97.9, status: 'SURGING' },
  { id: 'edge-6', region: 'Southeast Asia (Singapore)', colo: 'SIN', latencyMs: 9, throughputRps: 195000, cacheHitRatio: 99.3, status: 'HEALTHY' }
];

export const INITIAL_METRICS: MetricSnapshot = {
  gmvTotal: 11849204890, // $11.849 Billion
  gmvPreviousYear: 9420000000,
  ordersCount: 48920412,
  ordersPerSecond: 12480,
  activeParcelsInTransit: 14209500,
  onTimeDeliveryRate: 99.78,
  activeShoppersOnline: 4850200,
  globalEdgeCacheHitRate: 99.42,
  paymentGatewaySuccessRate: 99.98,
  serverClusterHealth: 100
};

export const INITIAL_ALERTS: SystemAlert[] = [
  {
    id: 'alert-1',
    type: 'SUCCESS',
    title: 'Flash Sale Peak Throughput Cleared',
    message: 'Processed 580,000 requests/sec with zero latency degradation on Cloudflare edge.',
    timestamp: 'Just now',
    source: 'FLASH_SALE_ENGINE'
  },
  {
    id: 'alert-2',
    type: 'INFO',
    title: 'Shenzhen Hub Rebalance Complete',
    message: '42 autonomous cargo flights queued for European & North American delivery lanes.',
    timestamp: '2 min ago',
    source: 'LOGISTICS_DISPATCH'
  },
  {
    id: 'alert-3',
    type: 'WARNING',
    title: 'Frankfurt Spoke High Inbound Surge',
    message: 'Inbound sorting load at 96.8% capacity. Dynamic drone re-routing activated.',
    timestamp: '5 min ago',
    source: 'EDGE_ROUTING'
  }
];
