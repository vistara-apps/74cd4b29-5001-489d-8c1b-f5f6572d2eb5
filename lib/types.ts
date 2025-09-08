// Core data model types
export interface User {
  userId: string;
  farcasterId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TokenProject {
  projectId: string;
  userId: string;
  contractAddress?: string;
  name: string;
  symbol: string;
  initialSupply: string;
  decimals: number;
  createdAt: Date;
  updatedAt: Date;
  deploymentStatus: 'pending' | 'deploying' | 'deployed' | 'failed';
}

export interface PresaleCampaign {
  campaignId: string;
  projectId: string;
  startDate: Date;
  endDate: Date;
  salePrice: string; // in ETH
  maxBuy: string;
  minBuy: string;
  totalSold: string;
  status: 'draft' | 'active' | 'paused' | 'completed' | 'cancelled';
}

export interface AirdropCampaign {
  airdropId: string;
  projectId: string;
  distributionDate: Date;
  totalDistributed: string;
  status: 'draft' | 'pending' | 'distributing' | 'completed' | 'failed';
}

export interface AirdropRecipient {
  recipientId: string;
  airdropId: string;
  address: string;
  amount: string;
  status: 'pending' | 'sent' | 'failed';
}

// UI Component Props
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'destructive' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface CardProps {
  variant?: 'default' | 'elevated';
  children: React.ReactNode;
  className?: string;
}

export interface TokenInputProps {
  label: string;
  type?: 'text' | 'number' | 'address';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  showLabel?: boolean;
}

// Form data types
export interface TokenCreationForm {
  name: string;
  symbol: string;
  initialSupply: string;
  decimals: number;
}

export interface PresaleForm {
  startDate: string;
  endDate: string;
  salePrice: string;
  maxBuy: string;
  minBuy: string;
}

export interface AirdropForm {
  recipients: Array<{
    address: string;
    amount: string;
  }>;
  distributionDate: string;
}
