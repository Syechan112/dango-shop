import React from 'react';
import { OrderStatus, PaymentStatus } from '../types';
import { cn } from '../lib/utils';
import { CheckCircle2, Clock, AlertCircle, XCircle, RotateCcw } from 'lucide-react';

interface StatusBadgeProps {
  status: OrderStatus | PaymentStatus;
  type?: 'order' | 'payment';
  className?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  type = 'order',
  className,
  size = 'md',
}) => {
  const getBadgeConfig = () => {
    switch (status) {
      case 'paid':
      case 'verified':
        return {
          label: status === 'paid' ? 'Paid' : 'Verified',
          icon: CheckCircle2,
          classes: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
        };
      case 'completed':
        return {
          label: 'Completed',
          icon: CheckCircle2,
          classes: 'bg-green-50 text-green-700 border-green-200/80',
        };
      case 'processing':
        return {
          label: 'Processing',
          icon: Clock,
          classes: 'bg-blue-50 text-blue-700 border-blue-200/80',
        };
      case 'waiting_verification':
        return {
          label: 'Waiting Verification',
          icon: Clock,
          classes: 'bg-amber-50 text-amber-700 border-amber-200/80',
        };
      case 'pending':
      case 'pending_payment':
        return {
          label: 'Pending Payment',
          icon: Clock,
          classes: 'bg-orange-50 text-orange-700 border-orange-200/80',
        };
      case 'cancelled':
      case 'rejected':
        return {
          label: status === 'cancelled' ? 'Cancelled' : 'Rejected',
          icon: XCircle,
          classes: 'bg-rose-50 text-rose-700 border-rose-200/80',
        };
      case 'expired':
        return {
          label: 'Expired',
          icon: AlertCircle,
          classes: 'bg-gray-100 text-gray-600 border-gray-200',
        };
      case 'refunded':
        return {
          label: 'Refunded',
          icon: RotateCcw,
          classes: 'bg-purple-50 text-purple-700 border-purple-200/80',
        };
      default:
        return {
          label: status,
          icon: Clock,
          classes: 'bg-gray-50 text-gray-700 border-gray-200',
        };
    }
  };

  const { label, icon: Icon, classes } = getBadgeConfig();

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium border rounded-md tracking-tight',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        classes,
        className
      )}
    >
      <Icon className={cn('shrink-0', size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5')} />
      <span>{label}</span>
    </span>
  );
};
