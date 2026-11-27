import React from 'react';
import {
  ShoppingBag,
  ShieldCheck,
  UtensilsCrossed,
  CheckCircle2,
} from 'lucide-react';
import { OrderStatus } from '../../types';

export interface OrderStepItem {
  status: OrderStatus;
  title: string;
  description: string;
  icon: React.ElementType;
}

export const orderSteps: OrderStepItem[] = [
  {
    status: 'pending_payment',
    title: 'Order placed',
    description: 'Your order has been successfully created.',
    icon: ShoppingBag,
  },
  {
    status: 'paid',
    title: 'Payment verified',
    description: 'Your payment has been confirmed by the seller.',
    icon: ShieldCheck,
  },
  {
    status: 'processing',
    title: 'Preparing your order',
    description: 'Your dango is being freshly prepared.',
    icon: UtensilsCrossed,
  },
  {
    status: 'completed',
    title: 'Ready to enjoy',
    description: 'Your order is ready. Enjoy every bite!',
    icon: CheckCircle2,
  },
];

export const orderFlow: OrderStatus[] = [
  'pending_payment',
  'waiting_verification',
  'paid',
  'processing',
  'completed',
];

export const getStepState = (currentStatus: OrderStatus, stepStatus: OrderStatus) => {
  if (currentStatus === 'cancelled' || currentStatus === 'expired') {
    return 'inactive';
  }

  const currentIndex = orderFlow.indexOf(currentStatus);
  const stepIndex = orderFlow.indexOf(stepStatus);

  if (currentIndex > stepIndex) return 'done';
  if (currentIndex === stepIndex) return 'current';

  return 'pending';
};

export const getProgress = (status: OrderStatus) => {
  if (status === 'cancelled' || status === 'expired') return 0;

  const index = orderFlow.indexOf(status);

  if (index < 0) return 0;

  return Math.min((index / 4) * 100, 100);
};
