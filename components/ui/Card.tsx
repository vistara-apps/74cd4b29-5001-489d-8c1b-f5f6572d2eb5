'use client';

import { cn } from '@/lib/utils';
import { type CardProps } from '@/lib/types';

export function Card({
  variant = 'default',
  children,
  className = '',
}: CardProps) {
  const variants = {
    default: 'glass-card rounded-lg p-6',
    elevated: 'glass-card rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow duration-200',
  };
  
  return (
    <div className={cn(variants[variant], className)}>
      {children}
    </div>
  );
}
