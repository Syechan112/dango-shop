import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div aria-hidden="true" className={`animate-pulse rounded-md bg-gray-200 ${className}`} />
);

interface SkeletonTextProps {
  lines?: number;
}

export const SkeletonText: React.FC<SkeletonTextProps> = ({ lines = 1 }) => (
  <div className="space-y-2">
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} className="h-3.5" />
    ))}
  </div>
);

interface SkeletonCardProps {
  className?: string;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ className = '' }) => (
  <div className={`bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm ${className}`}>
    <Skeleton className="aspect-[4/3] w-full rounded-xl mb-4" />
    <Skeleton className="h-4 w-3/4 mb-2" />
    <Skeleton className="h-3 w-full mb-1" />
    <Skeleton className="h-3 w-1/2" />
  </div>
);

interface SkeletonTableRowProps {
  columns?: number;
}

export const SkeletonTableRow: React.FC<SkeletonTableRowProps> = ({ columns = 4 }) => (
  <div className="flex items-center gap-4 py-3 border-b border-gray-100">
    {Array.from({ length: columns }).map((_, i) => (
      <Skeleton key={i} className="h-4" />
    ))}
  </div>
);
