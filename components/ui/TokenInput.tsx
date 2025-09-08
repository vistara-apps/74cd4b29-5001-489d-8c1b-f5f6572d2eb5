'use client';

import { cn } from '@/lib/utils';
import { type TokenInputProps } from '@/lib/types';

export function TokenInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
}: TokenInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;
    
    // Handle number type validation
    if (type === 'number') {
      // Allow empty string, numbers, and decimal points
      if (newValue !== '' && !/^\d*\.?\d*$/.test(newValue)) {
        return;
      }
    }
    
    // Handle address type validation
    if (type === 'address') {
      // Convert to lowercase for consistency
      newValue = newValue.toLowerCase();
    }
    
    onChange(newValue);
  };
  
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text-primary">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      
      <input
        type={type === 'address' ? 'text' : type}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          'input-field w-full',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      />
      
      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}
