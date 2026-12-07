'use client';

import { useNetworkStatus } from '@/helper/useNetworkStatus';

export default function NetworkBanner() {
  const isOnline = useNetworkStatus();

  if (isOnline) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        background: '#ef4444',
        color: '#fff',
        textAlign: 'center',
        padding: '10px',
        zIndex: 9999,
      }}
    >
      🚫 No Internet Connection
    </div>
  );
}