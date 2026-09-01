export default {
  async fetch(request: Request, env: any, ctx: any): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/v1/tracking')) {
      const trackingNumber = url.pathname.split('/').pop() || 'D11-8942-XF';
      return new Response(
        JSON.stringify({
          trackingNumber,
          status: 'IN_TRANSIT',
          colo: (request as any).cf?.colo || 'LAX',
          edgeTimestamp: new Date().toISOString(),
          sensors: {
            temperature: 20.4,
            humidity: 42,
            speedKmh: 890,
            batteryPercent: 98
          }
        }),
        {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=10, s-maxage=10'
          }
        }
      );
    }

    return new Response(JSON.stringify({ service: 'double11-tracking-worker', status: 'ONLINE' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
