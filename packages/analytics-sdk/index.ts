export interface AnalyticsEvent {
  eventName: string;
  category: string;
  properties?: Record<string, any>;
  timestamp: string;
}

export class Double11Analytics {
  private queue: AnalyticsEvent[] = [];

  public track(eventName: string, properties?: Record<string, any>) {
    const event: AnalyticsEvent = {
      eventName,
      category: 'COMMERCE_EVENT',
      properties,
      timestamp: new Date().toISOString()
    };
    this.queue.push(event);
    if (typeof window !== 'undefined') {
      console.log(`[Double11 Analytics Event] ${eventName}`, properties);
    }
  }

  public flush() {
    const eventsToSend = [...this.queue];
    this.queue = [];
    return eventsToSend;
  }
}
