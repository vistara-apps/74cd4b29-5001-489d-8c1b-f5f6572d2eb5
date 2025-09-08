'use client';

import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { useEffect } from 'react';

interface FrameWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export function FrameWrapper({ children, className = '' }: FrameWrapperProps) {
  const { setFrameReady } = useMiniKit();
  
  useEffect(() => {
    // Notify the frame that it's ready
    setFrameReady();
  }, [setFrameReady]);
  
  return (
    <div className={`min-h-screen bg-bg ${className}`}>
      {children}
    </div>
  );
}
