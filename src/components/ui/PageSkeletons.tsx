import React from 'react';
import { Skeleton } from './Skeleton';

export const CatalogSkeleton: React.FC = () => (
  <div className="min-h-screen bg-[#F3F4F6] pb-24">
    {/* Navbar Skeleton */}
    <div className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-xl" />
        <Skeleton className="w-32 h-4" />
      </div>
      <Skeleton className="w-24 h-9 rounded-xl" />
    </div>

    {/* Hero Skeleton */}
    <div className="max-w-6xl mx-auto px-4 mt-8">
      <Skeleton className="w-full h-48 sm:h-64 rounded-3xl mb-8" />

      {/* Filter Bar Skeleton */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-between items-center">
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="w-24 h-9 rounded-xl shrink-0" />
          ))}
        </div>
        <Skeleton className="w-full sm:w-64 h-9 rounded-xl" />
      </div>

      {/* Product Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-200/80 p-3.5 sm:p-4 shadow-tactile-sm">
            <Skeleton className="aspect-[4/3] w-full rounded-xl mb-3.5" />
            <Skeleton className="h-4 w-3/4 mb-2" />
            <Skeleton className="h-3 w-full mb-1" />
            <Skeleton className="h-3 w-1/2 mb-4" />
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <Skeleton className="w-16 h-4" />
              <div className="flex gap-2">
                <Skeleton className="w-14 h-8 rounded-lg" />
                <Skeleton className="w-14 h-8 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const OrderTrackingSkeleton: React.FC = () => (
  <main className="min-h-screen bg-[#F8F8F6] text-[#22251F]">
    <div className="mx-auto max-w-5xl px-5 py-7 sm:px-8 sm:py-10 lg:py-14">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <Skeleton className="w-32 h-5" />
        <Skeleton className="w-24 h-6 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 lg:gap-12">
        <div className="space-y-6">
          <Skeleton className="w-full h-40 rounded-2xl" />
          <Skeleton className="w-full h-64 rounded-2xl" />
          <Skeleton className="w-full h-48 rounded-2xl" />
        </div>
        <div>
          <Skeleton className="w-full h-72 rounded-2xl" />
        </div>
      </div>
    </div>
  </main>
);

export const PaymentSkeleton: React.FC = () => (
  <div className="min-h-screen bg-[#F3F4F6] py-8 px-4 flex items-center justify-center">
    <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm space-y-4">
      <Skeleton className="w-12 h-12 rounded-2xl mx-auto" />
      <Skeleton className="w-48 h-5 mx-auto" />
      <Skeleton className="w-32 h-4 mx-auto" />
      <Skeleton className="w-full h-12 rounded-xl mt-4" />
      <Skeleton className="w-full h-48 rounded-xl" />
      <Skeleton className="w-full h-11 rounded-xl" />
    </div>
  </div>
);

export const ReceiptSkeleton: React.FC = () => (
  <div className="min-h-screen bg-[#F3F4F6] py-8 px-4 flex flex-col items-center justify-center">
    <div className="max-w-md w-full mb-4 flex items-center justify-between">
      <Skeleton className="w-28 h-5" />
      <div className="flex gap-2">
        <Skeleton className="w-16 h-8 rounded-lg" />
        <Skeleton className="w-24 h-8 rounded-lg" />
      </div>
    </div>
    <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200/80 p-8 shadow-tactile-lg space-y-4">
      <Skeleton className="w-10 h-10 rounded-full mx-auto" />
      <Skeleton className="w-36 h-5 mx-auto" />
      <Skeleton className="w-48 h-3.5 mx-auto" />
      <Skeleton className="w-full h-24 rounded-xl my-4" />
      <Skeleton className="w-full h-32 rounded-xl" />
      <Skeleton className="w-full h-10 rounded-xl" />
    </div>
  </div>
);

export const PageSkeleton: React.FC = () => (
  <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-6">
    <div className="w-full max-w-5xl space-y-6">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-64 w-full rounded-3xl" />
      <Skeleton className="h-40 w-full rounded-2xl" />
    </div>
  </div>
);

export const SellerPageSkeleton: React.FC = () => (
  <div className="min-h-screen bg-[#F3F4F6] flex">
    {/* Sidebar mock */}
    <div className="w-64 bg-white border-r border-gray-200 hidden lg:block p-5 space-y-4">
      <Skeleton className="w-36 h-8 rounded-xl mb-8" />
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="w-full h-9 rounded-xl" />
      ))}
    </div>

    {/* Content mock */}
    <div className="flex-1 p-6 lg:p-8 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Skeleton className="w-48 h-6 mb-2" />
          <Skeleton className="w-64 h-3.5" />
        </div>
        <Skeleton className="w-28 h-9 rounded-xl" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-2xl" />
        ))}
      </div>

      <Skeleton className="w-full h-80 rounded-2xl" />
    </div>
  </div>
);
