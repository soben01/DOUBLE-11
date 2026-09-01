import type { Metadata } from 'next';
import '@/styles/globals.css';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import CommandPalette from '@/components/layout/CommandPalette';
import NotificationDrawer from '@/components/layout/NotificationDrawer';
import CartDrawer from '@/components/ecommerce/CartDrawer';
import Breadcrumbs from '@/components/navigation/Breadcrumbs';
import AppSimulationProvider from './AppSimulationProvider';

export const metadata: Metadata = {
  title: 'DOUBLE 11 | Global E-Commerce, Logistics & Real-Time Telemetry Ecosystem',
  description: 'Enterprise mega shopping festival platform with autonomous supply chain, real-time shipment telemetry, and Cloudflare edge hosting.',
  keywords: 'Double 11, Singles Day, Global Logistics, E-Commerce, Parcel Tracking, Realtime Telemetry, Cloudflare Pages',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-cyber-red selection:text-white">
        <AppSimulationProvider>
          <Header />
          <div className="flex-1 flex w-full max-w-7xl mx-auto px-4 sm:px-6">
            <Sidebar />
            <main className="flex-1 min-w-0 py-6 lg:px-8">
              <Breadcrumbs />
              {children}
            </main>
          </div>
          <Footer />
          <CommandPalette />
          <NotificationDrawer />
          <CartDrawer />
        </AppSimulationProvider>
      </body>
    </html>
  );
}
