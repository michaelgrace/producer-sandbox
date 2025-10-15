'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DomainDetector() {
  const pathname = usePathname();
  const [domain, setDomain] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setDomain(window.location.hostname);
    }
  }, []);

  // Map domains to routes (production only)
  const domainRouteMap: Record<string, string> = {
    'michaelangeloai.com': '/producer',
    'exponential.ist': '/downloader',
    'videocutsai.com': '/curator',
    'creatorsstudioai.com': '/',
  };

  const expectedRoute = domainRouteMap[domain];
  const isProduction = domain && !domain.includes('localhost');

  if (!isProduction) {
    return null; // Don't show in development
  }

  return (
    <div className="fixed bottom-4 right-4 p-3 bg-black/80 text-white text-xs rounded border border-white/30">
      <div><strong>Domain:</strong> {domain}</div>
      <div><strong>Route:</strong> {pathname}</div>
      {expectedRoute && pathname !== expectedRoute && (
        <div className="text-yellow-300 mt-2">
          ⚠️ Route mismatch! Expected: {expectedRoute}
        </div>
      )}
    </div>
  );
}
