'use client';

import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn('skeleton', className)} />
  );
}

export function SkeletonText({ className }: SkeletonProps) {
  return (
    <div className={cn('skeleton-text', className)} />
  );
}

export function SkeletonTitle({ className }: SkeletonProps) {
  return (
    <div className={cn('skeleton-title', className)} />
  );
}

export function SkeletonAvatar({ className }: SkeletonProps) {
  return (
    <div className={cn('skeleton-avatar', className)} />
  );
}

// Composite skeleton components for common layouts
export function SkeletonCard() {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center gap-3">
        <SkeletonAvatar />
        <div className="flex-1 space-y-2">
          <SkeletonTitle />
          <SkeletonText className="w-2/3" />
        </div>
      </div>
      <div className="space-y-2">
        <SkeletonText />
        <SkeletonText className="w-4/5" />
        <SkeletonText className="w-3/5" />
      </div>
    </div>
  );
}

export function SkeletonMetricCard() {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <SkeletonText className="w-20 h-5" />
        <Skeleton className="w-8 h-8 rounded-lg" />
      </div>
      <div className="space-y-2">
        <Skeleton className="w-16 h-8" />
        <SkeletonText className="w-24 h-4" />
      </div>
    </div>
  );
}

export function SkeletonProjectCard() {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-lg" />
          <div className="space-y-2">
            <SkeletonTitle className="w-32" />
            <SkeletonText className="w-20 h-3" />
          </div>
        </div>
        <Skeleton className="w-16 h-6 rounded-full" />
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <SkeletonText className="w-20 h-4" />
          <SkeletonText className="w-16 h-4" />
        </div>
        <Skeleton className="w-full h-2 rounded-full" />
      </div>
      
      <div className="flex gap-2">
        <Skeleton className="flex-1 h-9 rounded-lg" />
        <Skeleton className="flex-1 h-9 rounded-lg" />
      </div>
    </div>
  );
}

interface SkeletonListProps {
  count?: number;
  itemComponent?: React.ComponentType;
}

export function SkeletonList({ 
  count = 3, 
  itemComponent: ItemComponent = SkeletonCard 
}: SkeletonListProps) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <ItemComponent key={index} />
      ))}
    </div>
  );
}

export function SkeletonGrid({ 
  count = 6, 
  itemComponent: ItemComponent = SkeletonCard,
  columns = 3 
}: SkeletonListProps & { columns?: number }) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };
  
  return (
    <div className={cn('grid gap-6', gridClasses[columns as keyof typeof gridClasses] || gridClasses[3])}>
      {Array.from({ length: count }).map((_, index) => (
        <ItemComponent key={index} />
      ))}
    </div>
  );
}
