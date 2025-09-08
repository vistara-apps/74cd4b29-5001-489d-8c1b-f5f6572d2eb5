'use client';

import React from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { Button } from '@/components/ui/Button';
import { Wallet, LogOut, CheckCircle } from 'lucide-react';

interface WalletConnectProps {
  onConnectionChange?: (connected: boolean) => void;
}

export function WalletConnect({ onConnectionChange }: WalletConnectProps) {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    // Use the first available connector (usually injected wallet like MetaMask)
    const connector = connectors[0];
    if (connector) {
      connect({ connector });
    }
  };

  const handleDisconnect = () => {
    disconnect();
    onConnectionChange?.(false);
  };

  // Notify parent of connection changes
  React.useEffect(() => {
    onConnectionChange?.(isConnected);
  }, [isConnected, onConnectionChange]);

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
        <CheckCircle className="w-5 h-5 text-green-400" />
        <div className="flex-1">
          <p className="text-sm font-medium text-text-primary">Wallet Connected</p>
          <p className="text-xs text-text-secondary">
            {address.slice(0, 6)}...{address.slice(-4)}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleDisconnect}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
      <Wallet className="w-5 h-5 text-yellow-400" />
      <div className="flex-1">
        <p className="text-sm font-medium text-text-primary">Connect Wallet</p>
        <p className="text-xs text-text-secondary">
          Connect your wallet to enable x402 payments
        </p>
      </div>
      <Button
        variant="primary"
        size="sm"
        onClick={handleConnect}
        loading={isPending}
      >
        <Wallet className="w-4 h-4 mr-2" />
        Connect
      </Button>
    </div>
  );
}
