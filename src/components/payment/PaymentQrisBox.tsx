import React from 'react';
import { ArrowRight, Check, CheckCircle, RefreshCw, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Order, Store } from '../../types';
import { formatIDR } from '../../lib/utils';

interface PaymentQrisBoxProps {
  order: Order;
  store: Store | null;
  isChecking: boolean;
  onManualCheck: () => void;
}

export const PaymentQrisBox: React.FC<PaymentQrisBoxProps> = ({
  order,
  store,
  isChecking,
  onManualCheck,
}) => {
  const isPaid =
    order.payment_status === 'verified' ||
    order.order_status === 'paid' ||
    order.order_status === 'completed';

  if (isPaid) {
    return (
      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center"
        >
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
            <Check className="w-7 h-7" strokeWidth={3} />
          </div>
          <p className="mt-3 text-sm font-bold text-emerald-800">
            Pembayaran Lunas
          </p>
          <p className="text-xs text-emerald-700 mt-1">
            Pesanan <span className="font-mono font-semibold">{order.order_number}</span> terverifikasi sebesar{' '}
            <span className="font-mono font-bold">{formatIDR(order.total_amount)}</span>.
          </p>
        </motion.div>

        <div className="pt-1 space-y-2.5">
          <Link
            to={`/order/receipt/${order.tracking_token}`}
            className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-tactile-sm"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Lihat Struk Digital</span>
          </Link>
          <Link
            to={`/order/track/${order.tracking_token}`}
            className="w-full py-3 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-tactile-sm"
          >
            <span>Open Order Tracker</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl border border-dashed border-gray-300 bg-white text-center">
        <div className="w-48 h-48 mx-auto bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex items-center justify-center p-2">
          <img
            src={store?.qris_image_url || '/images/qris/qris.jpeg'}
            alt="Merchant Physical QRIS"
            className="w-full h-full object-contain"
          />
        </div>
        <p className="text-[11px] font-semibold text-app-secondary mt-2">
          Maison Dango Kyoto Official QRIS (NMID: ID10200388912)
        </p>
      </div>

      <div className="space-y-2 text-xs text-app-secondary">
        <div className="flex items-start gap-2">
          <span className="w-4 h-4 rounded-full bg-gray-100 text-app-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
            1
          </span>
          <span>Open your banking or e-wallet application (GoPay, OVO, BCA, etc).</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="w-4 h-4 rounded-full bg-gray-100 text-app-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
            2
          </span>
          <span>Scan the QR code above or at our physical counter.</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="w-4 h-4 rounded-full bg-gray-100 text-app-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
            3
          </span>
          <span>Show payment confirmation screen to the cashier for instant verification.</span>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onManualCheck}
          disabled={isChecking}
          className="w-full mb-3 py-2.5 rounded-xl border border-gray-200 bg-white text-app-primary text-xs font-semibold hover:bg-gray-50 flex items-center justify-center gap-2 shadow-tactile-sm transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
          <span>{isChecking ? 'Checking status...' : 'Check Payment Status'}</span>
        </button>

        <Link
          to={`/order/track/${order.tracking_token}`}
          className="w-full py-3 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-tactile-sm"
        >
          <span>Open Order Tracker</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
