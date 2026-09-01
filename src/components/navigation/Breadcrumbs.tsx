'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (pathname === '/') return null;

  const parts = pathname.split('/').filter(Boolean);

  return (
    <nav className="flex items-center gap-2 text-xs font-mono text-gray-400 mb-6">
      <Link href="/" className="hover:text-white flex items-center gap-1">
        <Home className="w-3.5 h-3.5" />
        <span>Hub</span>
      </Link>

      {parts.map((part, idx) => {
        const href = `/${parts.slice(0, idx + 1).join('/')}`;
        const isLast = idx === parts.length - 1;
        const formatted = part.replace('-', ' ').toUpperCase();

        return (
          <React.Fragment key={href}>
            <ChevronRight className="w-3 h-3 text-gray-600" />
            {isLast ? (
              <span className="text-white font-bold">{formatted}</span>
            ) : (
              <Link href={href} className="hover:text-white transition-colors">
                {formatted}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
