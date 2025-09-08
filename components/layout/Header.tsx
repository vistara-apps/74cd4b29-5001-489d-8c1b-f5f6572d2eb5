'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Search, Bell } from 'lucide-react';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export function Header({ title = 'Dashboard', subtitle }: HeaderProps) {
  return (
    <header className="bg-surface/50 backdrop-blur-sm border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Title Section */}
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">{title}</h1>
          {subtitle && (
            <p className="text-text-secondary mt-1">{subtitle}</p>
          )}
        </div>
        
        {/* Actions Section */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search projects..."
              className="input-field pl-10 pr-4 py-2 w-64"
            />
          </div>
          
          {/* Notifications */}
          <button className="p-2 hover:bg-surface/50 rounded-lg transition-colors duration-200">
            <Bell className="w-5 h-5 text-text-secondary" />
          </button>
          
          {/* Wallet Connection */}
          <Wallet>
            <ConnectWallet>
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8" />
                <Name className="text-text-primary" />
              </div>
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    </header>
  );
}
