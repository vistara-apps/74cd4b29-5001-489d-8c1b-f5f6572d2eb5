'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <Card variant="elevated" className={cn('text-center py-12', className)}>
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 bg-surface-hover rounded-full flex items-center justify-center">
          <Icon className="w-8 h-8 text-text-muted" />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-text-primary">
            {title}
          </h3>
          <p className="text-text-secondary max-w-md">
            {description}
          </p>
        </div>
        
        {action && (
          <Button onClick={action.onClick} className="mt-4">
            {action.label}
          </Button>
        )}
      </div>
    </Card>
  );
}
