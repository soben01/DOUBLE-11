'use client';

import React from 'react';
import { useLiveSimulation } from '@/hooks/useLiveSimulation';

export default function AppSimulationProvider({ children }: { children: React.ReactNode }) {
  useLiveSimulation(true);

  return <>{children}</>;
}
