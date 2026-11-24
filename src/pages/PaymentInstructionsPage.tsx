import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Order, Store } from '../types';
import { api } from '../lib/api';
import { formatIDR } from '../lib/utils';
import { QrCode, Clock, CheckCircle, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export const PaymentInstructionsPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [store, setStore] = useState<Store | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(15 * 60); // 15 mins default
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    async function loadOrder() {
      if (!token) return;
      const [ord, st] = await Promise.all([
        api.getOrderByToken(token),
        api.getStoreBySlug('maison-dango'),
      ]);
      setOrder(ord);
      setStore(st);

      if (ord) {
        const remaining = Math.max(
          0,
          Math.floor((new Date(ord.expires_at).getTime() - Date.now()) / 1000)
        );
        setTimeLeft(remaining);
      }
    }
    loadOrder();
  }, [token]);

  // Countdown timer effect
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleManualCheck = async () => {
    if (!token) return;
    setIsChecking(true);
    const updated = await api.getOrderByToken(token);
    if (updated) setOrder(updated);
    setTimeout(() => setIsChecking(false), 600);
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4">
        <div className="animate-pulse text-xs font-semibold text-app-muted">
          Loading payment instructions...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-8 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
        {/* Header */}
        <div className="text-center pb-5 border-b border-gray-100">
          <span className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-3">
            <QrCode className="w-6 h-6" />
          </span>
          <h1 className="text-lg font-bold text-app-primary">Physical QRIS Payment</h1>
          <p className="text-xs text-app-secondary mt-1">
            Order <span className="font-mono font-semibold text-app-primary">{order.order_number}</span>
          </p>
        </div>

        {/* Expiration Timer Banner */}
        <div className="my-4 p-3 rounded-xl bg-orange-50/80 border border-orange-200/60 flex items-center justify-between text-xs text-orange-800">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-orange-600 animate-pulse" />
            <span>Payment Window</span>
          </div>
          <span className="font-mono font-bold">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        </div>

        {/* Total Amount Card */}
        <div className="text-center p-4 bg-gray-50 rounded-xl border border-gray-100 mb-5">
          <span className="text-xs text-app-muted block">Total Payable Amount</span>
          <span className="text-2xl font-extrabold font-mono text-app-primary block mt-0.5">
            {formatIDR(order.total_amount)}
          </span>
          <span className="text-[11px] text-app-secondary mt-1 block">
            Please pay the exact nominal to expedite manual verification
          </span>
        </div>

        {/* QRIS Code Image Stage */}
        <div className="p-4 bg-white rounded-xl border border-gray-200 text-center shadow-tactile-sm mb-5">
          <div className="w-48 h-48 mx-auto rounded-lg overflow-hidden border border-gray-100 p-2 bg-white flex items-center justify-center">
            {store?.qris_image_url ? (
              <img
                src={store.qris_image_url}
                alt="QRIS Merchant QR Code"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="text-xs text-app-muted">Physical QRIS Code</div>
            )}
          </div>
          <p className="text-[11px] font-semibold text-app-primary mt-2">
            Merchant: {store?.name || 'Maison Dango'}
          </p>
          <span className="text-[10px] text-app-muted block">
            NMID: ID1020038849202 • GPN / QRIS
          </span>
        </div>

        {/* Verification Instructions Checklist */}
        <div className="space-y-2 text-xs text-app-secondary mb-6 bg-gray-50/60 p-3.5 rounded-xl border border-gray-100">
          <div className="flex items-start gap-2">
            <span className="w-4 h-4 rounded-full bg-[#4A6B53] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
              1
            </span>
            <span>Open your mobile banking or e-wallet (BCA, Mandiri, GoPay, OVO, Dana).</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-4 h-4 rounded-full bg-[#4A6B53] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
              2
            </span>
            <span>Scan the physical QRIS code above and enter {formatIDR(order.total_amount)}.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-4 h-4 rounded-full bg-[#4A6B53] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
              3
            </span>
            <span>Seller will verify transactions via merchant terminal and process your dango.</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <Link
            to={`/order/track/${order.tracking_token}`}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold text-xs transition-colors shadow-tactile-sm"
          >
            <span>Check Live Order Status</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={handleManualCheck}
            disabled={isChecking}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-xs font-medium text-app-secondary hover:text-app-primary hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
            <span>{isChecking ? 'Checking...' : 'Refresh Status'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
