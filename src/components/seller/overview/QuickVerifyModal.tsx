import React from 'react';
import { CustomModal } from '../../CustomModal';
import { Order } from '../../../types';
import { formatIDR } from '../../../lib/utils';

interface QuickVerifyModalProps {
  order: Order | null;
  chkMerchant: boolean;
  chkNominal: boolean;
  chkUnused: boolean;
  isVerifying: boolean;
  onMerchantChange: (checked: boolean) => void;
  onNominalChange: (checked: boolean) => void;
  onUnusedChange: (checked: boolean) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export const QuickVerifyModal: React.FC<QuickVerifyModalProps> = ({
  order,
  chkMerchant,
  chkNominal,
  chkUnused,
  isVerifying,
  onMerchantChange,
  onNominalChange,
  onUnusedChange,
  onClose,
  onConfirm,
}) => {
  return (
    <CustomModal
      isOpen={Boolean(order)}
      onClose={onClose}
      title={order ? `Verify Payment: ${order.order_number}` : 'Payment Verification'}
      maxWidth="md"
    >
      {order && (
        <div className="space-y-5">
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-app-muted">Customer:</span>
              <span className="font-bold text-app-primary">{order.customer_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-app-muted">Expected Nominal:</span>
              <span className="font-mono font-extrabold text-base text-[#4A6B53]">
                {formatIDR(order.total_amount)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-app-muted">Payment Method:</span>
              <span className="text-app-primary font-medium">Physical QRIS Scan</span>
            </div>
          </div>

          <div className="space-y-2.5 p-4 rounded-xl bg-amber-50/60 border border-amber-200/70 text-xs">
            <span className="font-bold text-amber-900 block mb-1 uppercase tracking-wider">
              Seller Merchant Checklist:
            </span>

            <label className="flex items-center gap-2.5 py-1 cursor-pointer text-app-primary">
              <input
                type="checkbox"
                checked={chkMerchant}
                onChange={(e) => onMerchantChange(e.target.checked)}
                className="w-4 h-4 rounded text-[#4A6B53] shrink-0"
              />
              <span>Transaction found on merchant mobile app</span>
            </label>

            <label className="flex items-center gap-2.5 py-1 cursor-pointer text-app-primary">
              <input
                type="checkbox"
                checked={chkNominal}
                onChange={(e) => onNominalChange(e.target.checked)}
                className="w-4 h-4 rounded text-[#4A6B53] shrink-0"
              />
              <span>Nominal matches {formatIDR(order.total_amount)} exactly</span>
            </label>

            <label className="flex items-center gap-2.5 py-1 cursor-pointer text-app-primary">
              <input
                type="checkbox"
                checked={chkUnused}
                onChange={(e) => onUnusedChange(e.target.checked)}
                className="w-4 h-4 rounded text-[#4A6B53] shrink-0"
              />
              <span>Not used for any previous transaction</span>
            </label>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-app-secondary hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!chkMerchant || !chkNominal || !chkUnused || isVerifying}
              onClick={onConfirm}
              className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-tactile-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isVerifying ? 'Confirming...' : 'Confirm & Release Dango'}
            </button>
          </div>
        </div>
      )}
    </CustomModal>
  );
};
