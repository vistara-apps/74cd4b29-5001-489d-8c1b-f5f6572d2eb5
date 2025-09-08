'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { TokenInput } from '@/components/ui/TokenInput';
import { type TokenCreationForm } from '@/lib/types';
import { TOKEN_DEFAULTS } from '@/lib/constants';
import { validateTokenSymbol } from '@/lib/utils';

interface TokenCreationFormProps {
  onSubmit: (data: TokenCreationForm) => void;
  loading?: boolean;
}

export function TokenCreationForm({ onSubmit, loading = false }: TokenCreationFormProps) {
  const [formData, setFormData] = useState<TokenCreationForm>({
    name: '',
    symbol: '',
    initialSupply: TOKEN_DEFAULTS.initialSupply,
    decimals: TOKEN_DEFAULTS.decimals,
  });
  
  const [errors, setErrors] = useState<Partial<Record<keyof TokenCreationForm, string>>>({});
  
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof TokenCreationForm, string>> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Token name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Token name must be at least 2 characters';
    }
    
    if (!formData.symbol.trim()) {
      newErrors.symbol = 'Token symbol is required';
    } else if (!validateTokenSymbol(formData.symbol)) {
      newErrors.symbol = 'Symbol must be 2-10 uppercase letters';
    }
    
    const supply = parseFloat(formData.initialSupply);
    if (!formData.initialSupply || isNaN(supply) || supply <= 0) {
      newErrors.initialSupply = 'Initial supply must be greater than 0';
    } else if (supply > parseFloat(TOKEN_DEFAULTS.maxSupply)) {
      newErrors.initialSupply = `Initial supply cannot exceed ${TOKEN_DEFAULTS.maxSupply}`;
    }
    
    if (formData.decimals < 0 || formData.decimals > 18) {
      newErrors.decimals = 'Decimals must be between 0 and 18';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };
  
  const updateField = (field: keyof TokenCreationForm, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };
  
  return (
    <Card variant="elevated">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-2">Create New Token</h2>
          <p className="text-text-secondary">
            Deploy a custom ERC-20 token on the Base network with just a few clicks.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TokenInput
            label="Token Name"
            value={formData.name}
            onChange={(value) => updateField('name', value)}
            placeholder="e.g., My Awesome Token"
            error={errors.name}
            required
          />
          
          <TokenInput
            label="Token Symbol"
            value={formData.symbol}
            onChange={(value) => updateField('symbol', value.toUpperCase())}
            placeholder="e.g., MAT"
            error={errors.symbol}
            required
          />
          
          <TokenInput
            label="Initial Supply"
            type="number"
            value={formData.initialSupply}
            onChange={(value) => updateField('initialSupply', value)}
            placeholder="1000000"
            error={errors.initialSupply}
            required
          />
          
          <TokenInput
            label="Decimals"
            type="number"
            value={formData.decimals.toString()}
            onChange={(value) => updateField('decimals', parseInt(value) || 0)}
            placeholder="18"
            error={errors.decimals}
            required
          />
        </div>
        
        {/* Preview */}
        <div className="p-4 bg-bg/50 rounded-lg border border-gray-700">
          <h3 className="text-sm font-medium text-text-primary mb-2">Preview</h3>
          <div className="text-sm text-text-secondary space-y-1">
            <p>Name: {formData.name || 'Token Name'}</p>
            <p>Symbol: {formData.symbol || 'SYMBOL'}</p>
            <p>Supply: {Number(formData.initialSupply || 0).toLocaleString()} tokens</p>
            <p>Decimals: {formData.decimals}</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            className="flex-1"
          >
            Deploy Token Contract
          </Button>
          
          <Button
            type="button"
            variant="outline"
            onClick={() => setFormData({
              name: '',
              symbol: '',
              initialSupply: TOKEN_DEFAULTS.initialSupply,
              decimals: TOKEN_DEFAULTS.decimals,
            })}
          >
            Reset
          </Button>
        </div>
      </form>
    </Card>
  );
}
