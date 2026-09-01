import { ShipmentTracking, Product, Order } from '@double11/shared-types';

export interface ClientConfig {
  apiKey: string;
  baseUrl?: string;
  edgeRegion?: string;
}

export class Double11Client {
  private apiKey: string;
  private baseUrl: string;

  constructor(config: ClientConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl || 'https://api.double11.internal';
  }

  public tracking = {
    getTelemetry: async (trackingNumber: string): Promise<ShipmentTracking> => {
      const res = await fetch(`${this.baseUrl}/api/v1/tracking/${trackingNumber}`, {
        headers: { Authorization: `Bearer ${this.apiKey}` }
      });
      return res.json();
    }
  };

  public ecommerce = {
    lockFlashStock: async (productId: string, quantity: number = 1) => {
      const res = await fetch(`${this.baseUrl}/api/v1/orders/flash-lock`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({ productId, quantity })
      });
      return res.json();
    }
  };
}
