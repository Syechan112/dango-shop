import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartItem } from '../../types';
import { formatIDR } from '../../lib/utils';

interface CheckoutSummaryProps {
  items: CartItem[];
  subtotal: number;
}

export const CheckoutSummary: React.FC<CheckoutSummaryProps> = ({ items, subtotal }) => (
  <div className="md:col-span-2 space-y-4">
    <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
        <ShoppingBag className="w-4 h-4 text-[#4A6B53]" />
        <h3 className="text-xs font-bold text-app-primary uppercase tracking-wider">
          Order Summary ({items.length} items)
        </h3>
      </div>

      <div className="space-y-3 divide-y divide-gray-50">
        {items.map((it) => (
          <div key={it.product.id} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
            <div>
              <span className="font-semibold text-app-primary block">{it.product.name}</span>
              <span className="text-app-muted">Qty: {it.quantity}</span>
              {it.variant_note && (
                <span className="text-[10px] text-app-secondary block">({it.variant_note})</span>
              )}
            </div>
            <span className="font-mono font-semibold text-app-primary">
              {formatIDR(it.product.price * it.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs font-semibold text-app-secondary">Grand Total</span>
        <span className="text-base font-bold font-mono text-app-primary">{formatIDR(subtotal)}</span>
      </div>
    </div>
  </div>
);
