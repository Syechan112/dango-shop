import React from 'react';
import { Phone, StickyNote, Receipt } from 'lucide-react';
import { CustomModal } from '../../CustomModal';
import { StatusBadge } from '../../StatusBadge';
import { Order } from '../../../types';
import { formatIDR } from '../../../lib/utils';
import { VerificationChecklist } from './VerificationChecklist';

interface SellerOrderVerificationModalProps {
  order: Order | null;
  chkMerchantFound: boolean;
  chkAmountMatches: boolean;
  chkNotUsedPreviously: boolean;
  isProcessing: boolean;
  canConfirm: boolean;
  onMerchantChange: (checked: boolean) => void;
  onAmountChange: (checked: boolean) => void;
  onUnusedChange: (checked: boolean) => void;
  onClose: () => void;
  onConfirm: (action: 'confirm' | 'reject') => void;
  onStatusTransition: (status: string) => void;
  generateWhatsAppLink?: (ord: Order) => string;
}

export const SellerOrderVerificationModal: React.FC<SellerOrderVerificationModalProps> = ({
  order,
  chkMerchantFound,
  chkAmountMatches,
  chkNotUsedPreviously,
  isProcessing,
  canConfirm,
  onMerchantChange,
  onAmountChange,
  onUnusedChange,
  onClose,
  onConfirm,
  onStatusTransition,
  generateWhatsAppLink,
}) => {
  return (
    <CustomModal
      isOpen={Boolean(order)}
      onClose={() => onClose()}
      title={
        order ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono font-bold tracking-tight">{order.order_number}</span>
            <StatusBadge status={order.order_status} size="sm" />
          </div>
        ) : (
          'Order Details'
        )
      }
      maxWidth="lg"
    >
      {order && (
        <div className="space-y-5">
          {/* Customer Summary Card */}
          <div className="p-4 rounded-2xl bg-[#F7F7F8] border border-gray-200/80 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#4A6B53] text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {order.customer_name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-app-muted block">
                    Customer
                  </span>
                  <span className="text-sm font-bold text-app-primary block truncate">
                    {order.customer_name}
                  </span>
                </div>
              </div>

              {order.customer_phone && (
                <a
                  href={`tel:${order.customer_phone}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-mono font-semibold text-app-primary hover:border-[#4A6B53] hover:text-[#4A6B53] transition-colors shrink-0 shadow-tactile-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-[#4A6B53]" />
                  <span>{order.customer_phone}</span>
                </a>
              )}
            </div>

            {order.order_notes && (
              <div className="p-3 rounded-xl bg-white border border-gray-200/70 flex items-start gap-2 text-xs">
                <StickyNote className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-app-muted block">
                    Customer Note
                  </span>
                  <p className="text-app-primary italic font-medium mt-0.5">"{order.order_notes}"</p>
                </div>
              </div>
            )}
          </div>

          {/* Order Items Breakdown */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <h4 className="text-xs font-bold text-app-primary uppercase tracking-wider flex items-center gap-1.5">
                <Receipt className="w-3.5 h-3.5 text-app-muted" />
                <span>Order Items</span>
              </h4>
              <span className="text-[11px] font-mono font-semibold text-app-muted">
                {order.items?.length || 0} item(s)
              </span>
            </div>

            <div className="divide-y divide-gray-100 border border-gray-200/80 rounded-2xl overflow-hidden bg-white">
              {order.items?.map((it) => (
                <div key={it.id} className="p-3.5 flex items-start justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <span className="font-semibold text-app-primary block">{it.product_name}</span>
                    <span className="text-app-muted font-mono text-[11px]">
                      {it.quantity} x {formatIDR(it.unit_price)}
                    </span>
                    {it.variant_note && (
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-gray-100 text-[10px] text-app-secondary font-medium">
                        {it.variant_note}
                      </span>
                    )}
                  </div>
                  <span className="font-mono font-bold text-app-primary shrink-0 tabular-nums">
                    {formatIDR(it.subtotal)}
                  </span>
                </div>
              ))}
              <div className="px-3.5 py-3 bg-[#F7F7F8] flex items-center justify-between text-xs font-bold border-t border-gray-200/80">
                <span className="text-app-secondary uppercase tracking-wider">Grand Total</span>
                <span className="text-base font-mono font-extrabold text-[#4A6B53] tabular-nums">
                  {formatIDR(order.total_amount)}
                </span>
              </div>
            </div>
          </div>

          <VerificationChecklist
            order={order}
            chkMerchantFound={chkMerchantFound}
            chkAmountMatches={chkAmountMatches}
            chkNotUsedPreviously={chkNotUsedPreviously}
            isProcessing={isProcessing}
            canConfirm={canConfirm}
            onMerchantChange={onMerchantChange}
            onAmountChange={onAmountChange}
            onUnusedChange={onUnusedChange}
            onConfirm={onConfirm}
            onStatusTransition={onStatusTransition}
            generateWhatsAppLink={generateWhatsAppLink}
          />
        </div>
      )}
    </CustomModal>
  );
};
