'use client';

import { cn } from '@/lib/utils';
import { type ButtonProps } from '@/lib/types';
import { Loader2 } from 'lucide-react';

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  children,
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-600 focus:bg-primary-600 focus:ring-primary/50 active:bg-primary-700 shadow-lg hover:shadow-xl disabled:hover:bg-primary',
    secondary: 'bg-surface text-text-primary hover:bg-surface-hover focus:bg-surface-hover border border-border focus:ring-accent/50 active:bg-surface-active disabled:hover:bg-surface',
    destructive: 'bg-error text-white hover:bg-error-dark focus:bg-error-dark focus:ring-error/50 active:bg-error-dark shadow-lg hover:shadow-xl disabled:hover:bg-error',
    outline: 'border border-border text-text-primary hover:bg-surface/50 hover:border-border-light focus:bg-surface/50 focus:border-accent focus:ring-accent/50 active:bg-surface/70 disabled:hover:bg-transparent disabled:hover:border-border',
  };
  
  const sizes = {
    sm: 'px-3 py-2 text-sm rounded-md',
    md: 'px-6 py-3 text-base rounded-lg',
    lg: 'px-8 py-4 text-lg rounded-xl',
  };
  
  const isDisabled = disabled || loading;
  
  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
    >
      {loading && (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      )}
      {children}
    </button>
  );
}
