export const APP_CONFIG = {
  name: 'TokenForge',
  tagline: 'Mint, Deploy, and Manage Tokens Seamlessly on Base',
  version: '1.0.0',
  supportEmail: 'support@tokenforge.app',
} as const;

export const CHAIN_CONFIG = {
  chainId: 8453, // Base mainnet
  name: 'Base',
  currency: 'ETH',
  explorerUrl: 'https://basescan.org',
  rpcUrl: 'https://mainnet.base.org',
} as const;

export const TOKEN_DEFAULTS = {
  decimals: 18,
  initialSupply: '1000000',
  maxSupply: '1000000000',
  minSupply: '1000',
} as const;

export const PRESALE_DEFAULTS = {
  minBuy: '0.01',
  maxBuy: '10',
  duration: 7, // days
} as const;

export const AIRDROP_DEFAULTS = {
  maxRecipients: 1000,
  minAmount: '1',
} as const;

export const UI_CONFIG = {
  animations: {
    fast: 100,
    base: 200,
    slow: 300,
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
} as const;

export const NAVIGATION_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    href: '/',
  },
  {
    id: 'create',
    label: 'Create',
    icon: 'Plus',
    href: '/create',
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: 'FolderOpen',
  },
  {
    id: 'presales',
    label: 'Pre-Sales',
    icon: 'TrendingUp',
  },
  {
    id: 'airdrops',
    label: 'Airdrops',
    icon: 'Gift',
  },
  {
    id: 'tokens',
    label: 'Tokens',
    icon: 'Coins',
  },
] as const;

export const STATUS_COLORS = {
  pending: 'text-yellow-400',
  deploying: 'text-blue-400',
  deployed: 'text-green-400',
  failed: 'text-red-400',
  active: 'text-green-400',
  paused: 'text-yellow-400',
  completed: 'text-gray-400',
  cancelled: 'text-red-400',
  draft: 'text-gray-400',
  distributing: 'text-blue-400',
  sent: 'text-green-400',
} as const;

export const MOCK_DATA = {
  user: {
    userId: 'user_123',
    farcasterId: 'fc_456',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date(),
  },
  projects: [
    {
      projectId: 'proj_1',
      userId: 'user_123',
      contractAddress: '0x1234567890123456789012345678901234567890',
      name: 'MyToken',
      symbol: 'MTK',
      initialSupply: '1000000',
      decimals: 18,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date(),
      deploymentStatus: 'deployed' as const,
    },
    {
      projectId: 'proj_2',
      userId: 'user_123',
      name: 'CommunityToken',
      symbol: 'CTK',
      initialSupply: '500000',
      decimals: 18,
      createdAt: new Date('2024-02-01'),
      updatedAt: new Date(),
      deploymentStatus: 'deploying' as const,
    },
  ],
} as const;
