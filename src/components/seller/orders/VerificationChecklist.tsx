import React from 'react';
import { Check, CheckCircle2, QrCode, ShieldCheck, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Order } from '../../../types';
import { formatIDR } from '../../../lib/utils';
import { StatusTransitionButtons } from './StatusTransitionButtons';
import { WhatsAppHandoff } from './WhatsAppHandoff';

interface VerificationChecklistProps {
  order: Order | null;
  chkMerchantFound: boolean;
  chkAmountMatches: boolean;
  chkNotUsedPreviously: boolean;
  isProcessing: boolean;
  canConfirm: boolean;
  onMerchantChange: (checked: boolean) => void;
  onAmountChange: (checked: boolean) => void;
  onUnusedChange: (checked: boolean) => void;
  onConfirm: (action: 'confirm' | 'reject') => void;
  onStatusTransition: (status: string) => void;
  generateWhatsAppLink?: (ord: Order) => string;
}

export const VerificationChecklist: React.FC<VerificationChecklistProps> = ({
  order,
  chkMerchantFound,
  chkAmountMatches,
  chkNotUsedPreviously,
  isProcessing,
  canConfirm,
  onMerchantChange,
  onAmountChange,
  onUnusedChange,
  onConfirm,
  onStatusTransition,
  generateWhatsAppLink,
}) => {
  if (!order) return null;

  const isVerified = order.payment_status === 'verified';
  const checkedCount = [chkMerchantFound, chkAmountMatches, chkNotUsedPreviously].filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / 3) * 100);

  const checklistSteps = [
    {
      id: 'merchant-found',
      step: 1,
      checked: chkMerchantFound,
      onChange: onMerchantChange,
      title: 'Cek mutasi masuk di aplikasi merchant',
      description: 'Pastikan transaksi QRIS terbaru sudah muncul di BCA / Mandiri / GoPay Merchant.',
    },
    {
      id: 'amount-matches',
      step: 2,
      checked: chkAmountMatches,
      onChange: onAmountChange,
      title: `Nominal tepat ${formatIDR(order.total_amount)}`,
      description: 'Jumlah yang masuk harus sama persis dengan total tagihan pesanan ini.',
    },
    {
      id: 'not-used',
      step: 3,
      checked: chkNotUsedPreviously,
      onChange: onUnusedChange,
      title: 'Bukti transaksi belum pernah dipakai',
      description: 'Jam & referensi mutasi belum digunakan untuk mengonfirmasi order lain.',
    },
  ];

  return (
    <div className="space-y-4">
      {isVerified ? (
        <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-tactile-sm">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
              QRIS Payment Verified
            </h4>
            <p className="text-xs text-emerald-800 mt-0.5">
              Pembayaran sebesar{' '}
              <strong className="font-mono">{formatIDR(order.total_amount)}</strong> telah
              dikonfirmasi pada{' '}
              <span className="font-mono font-semibold">
                {new Date(order.updated_at).toLocaleTimeString('id-ID')}
              </span>
              .
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-amber-200/90 bg-gradient-to-b from-amber-50/70 to-white p-4 space-y-4 shadow-tactile-sm">
          {/* Header & Progress */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <QrCode className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wider">
                  Verifikasi Pembayaran QRIS
                </h4>
                <p className="text-[11px] text-amber-800/90 mt-0.5">
                  Centang 3 poin di bawah sebelum melepas pesanan.
                </p>
              </div>
            </div>

            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold shrink-0 border ${
                checkedCount === 3
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                  : 'bg-white text-amber-900 border-amber-200'
              }`}
            >
              {checkedCount}/3
            </span>
          </div>

          {/* Expected Amount Spotlight */}
          <div className="p-3 rounded-xl bg-white border border-amber-200/70 flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold text-app-secondary">
              Nominal yang harus masuk:
            </span>
            <span className="text-base font-mono font-extrabold text-[#4A6B53] tabular-nums">
              {formatIDR(order.total_amount)}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 rounded-full bg-amber-100 overflow-hidden">
            <motion.div
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={`h-full rounded-full ${
                checkedCount === 3 ? 'bg-emerald-600' : 'bg-amber-500'
              }`}
            />
          </div>

          {/* Tactile Checklist Cards */}
          <div className="space-y-2">
            {checklistSteps.map((item) => (
              <label
                key={item.id}
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none ${
                  item.checked
                    ? 'bg-emerald-50/70 border-emerald-300 shadow-tactile-sm'
                    : 'bg-white border-gray-200/90 hover:border-amber-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.onChange(e.target.checked)}
                  className="sr-only"
                />

                <span
                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                    item.checked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-gray-300 text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold text-app-muted">
                      0{item.step}
                    </span>
                    <span
                      className={`text-xs font-bold leading-snug ${
                        item.checked ? 'text-emerald-950' : 'text-app-primary'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-app-secondary mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </label>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="pt-1 flex flex-col-reverse sm:flex-row gap-2.5">
            <button
              type="button"
              disabled={isProcessing}
              onClick={() => onConfirm('reject')}
              className="sm:w-28 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 font-semibold text-xs transition-colors disabled:opacity-50"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Reject</span>
            </button>

            <button
              type="button"
              disabled={!canConfirm || isProcessing}
              onClick={() => onConfirm('confirm')}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-tactile-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>
                {isProcessing
                  ? 'Processing...'
                  : canConfirm
                    ? 'Confirm Payment (Paid)'
                    : `Complete ${3 - checkedCount} more check${3 - checkedCount > 1 ? 's' : ''}`}
              </span>
            </button>
          </div>
        </div>
      )}

      {isVerified && (
        <StatusTransitionButtons
          order={order}
          onProcessing={() => onStatusTransition('processing')}
          onCompleted={() => onStatusTransition('completed')}
        />
      )}

      <WhatsAppHandoff order={order} generateWhatsAppLink={generateWhatsAppLink} />
    </div>
  );
};
