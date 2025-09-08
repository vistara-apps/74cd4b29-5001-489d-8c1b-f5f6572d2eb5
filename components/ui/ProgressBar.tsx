'use client';

import { cn } from '@/lib/utils';
import { type ProgressBarProps } from '@/lib/types';

export function ProgressBar({
  value,
  max,
  className = '',
  showLabel = false,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div className={cn('space-y-2', className)}>
      {showLabel && (
        <div className="flex justify-between text-sm text-text-secondary">
          <span>{value.toLocaleString()}</span>
          <span>{max.toLocaleString()}</span>
        </div>
      )}
      
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      {showLabel && (
        <div className="text-center text-sm text-text-secondary">
          {percentage.toFixed(1)}% Complete
        </div>
      )}
    </div>
  );
}
