import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Order, Store } from '../types';
import { api } from '../lib/api';
import { formatIDR, saveGuestOrderToken } from '../lib/utils';
import { QrCode, Clock, CheckCircle } from 'lucide-react';
import { PaymentQrisBox } from '../components/payment/PaymentQrisBox';
import { PaymentSkeleton } from '../components/ui/PageSkeletons';

export const PaymentInstructionsPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [store, setStore] = useState<Store | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(15 * 60);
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
    if (token) {
      saveGuestOrderToken(token);
    }
  }, [token]);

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
    return <PaymentSkeleton />;
  }

  const isPaid =
    order.payment_status === 'verified' ||
    order.order_status === 'paid' ||
    order.order_status === 'completed';

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-8 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
        <div className="text-center pb-5 border-b border-gray-100">
          <span
            className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 ${
              isPaid ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}
          >
            {isPaid ? <CheckCircle className="w-6 h-6" /> : <QrCode className="w-6 h-6" />}
          </span>
          <h1 className="text-lg font-bold text-app-primary">
            {isPaid ? 'Pembayaran Berhasil' : 'Physical QRIS Payment'}
          </h1>
          <p className="text-xs text-app-secondary mt-1">
            Order <span className="font-mono font-semibold text-app-primary">{order.order_number}</span>
          </p>
        </div>

        {!isPaid && (
          <div className="my-4 p-3 rounded-xl bg-orange-50/80 border border-orange-200/60 flex items-center justify-between text-xs text-orange-800">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-600 animate-pulse" />
              <span>Payment Window</span>
            </div>
            <span className="font-mono font-bold">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
        )}

        <div className="text-center p-4 bg-gray-50 rounded-xl border border-gray-100 mb-5">
          <span className="text-xs text-app-muted block">
            {isPaid ? 'Total Terbayar' : 'Total Payable Amount'}
          </span>
          <span className="text-2xl font-bold font-mono text-[#4A6B53]">
            {formatIDR(order.total_amount)}
          </span>
        </div>

        <PaymentQrisBox
          order={order}
          store={store}
          isChecking={isChecking}
          onManualCheck={handleManualCheck}
        />
      </div>
    </div>
  );
};
