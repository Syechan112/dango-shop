import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Order, Store } from '../types';
import { api } from '../lib/api';
import { formatIDR } from '../lib/utils';
import { Printer, Share2, CheckCircle2, ArrowLeft, Store as StoreIcon } from 'lucide-react';

export const ReceiptPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [store, setStore] = useState<Store | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!token) return;
      const [ord, st] = await Promise.all([
        api.getOrderByToken(token),
        api.getStoreBySlug('maison-dango'),
      ]);
      setOrder(ord);
      setStore(st);
    }
    loadData();
  }, [token]);

  if (!order || !store) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4">
        <div className="animate-pulse text-xs font-semibold text-app-muted">
          Generating digital receipt...
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-8 px-4 flex flex-col items-center justify-center">
      {/* Top Floating Action Bar (Hidden when printing) */}
      <div className="max-w-md w-full mb-4 flex items-center justify-between no-print">
        <Link
          to={`/order/track/${order.tracking_token}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-app-secondary hover:text-app-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Tracker</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium text-app-primary hover:bg-gray-50 shadow-tactile-sm transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-app-secondary" />
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold shadow-tactile-sm transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Receipt</span>
          </button>
        </div>
      </div>

      {/* Official Receipt Card */}
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200/80 p-8 shadow-tactile-lg relative">
        {/* Receipt Header */}
        <div className="text-center pb-6 border-b border-dashed border-gray-200">
          <span className="text-3xl block mb-1">🍡</span>
          <h1 className="text-lg font-bold text-app-primary">{store.name}</h1>
          <p className="text-xs text-app-secondary mt-0.5">{store.address}</p>
          <p className="text-xs text-app-muted mt-0.5">Tel: {store.phone}</p>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold mt-4">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>OFFICIAL RECEIPT — PAID</span>
          </div>
        </div>

        {/* Transaction Metadata */}
        <div className="py-4 border-b border-gray-100 text-xs space-y-1.5 font-mono">
          <div className="flex justify-between">
            <span className="text-app-muted">Receipt Ref:</span>
            <span className="text-app-primary font-bold">{order.order_number}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-app-muted">Date & Time:</span>
            <span className="text-app-primary">
              {new Date(order.created_at).toLocaleString('id-ID')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-app-muted">Customer:</span>
            <span className="text-app-primary font-semibold">{order.customer_name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-app-muted">Payment:</span>
            <span className="text-app-primary">QRIS Physical (Verified)</span>
          </div>
        </div>

        {/* Items Breakdown */}
        <div className="py-4 border-b border-dashed border-gray-200 space-y-2.5">
          {order.items?.map((it) => (
            <div key={it.id} className="flex items-start justify-between text-xs">
              <div className="flex-1 pr-3">
                <span className="font-semibold text-app-primary block">{it.product_name}</span>
                <span className="text-[11px] text-app-muted font-mono">
                  {it.quantity} x {formatIDR(it.unit_price)}
                </span>
                {it.variant_note && (
                  <span className="text-[10px] text-app-secondary block italic">
                    Note: {it.variant_note}
                  </span>
                )}
              </div>
              <span className="font-mono font-semibold text-app-primary">
                {formatIDR(it.subtotal)}
              </span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="py-4 border-b border-gray-100 space-y-1.5 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-app-secondary">Subtotal</span>
            <span className="text-app-primary">{formatIDR(order.total_amount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-app-secondary">Tax & Merchant Fee</span>
            <span className="text-app-primary">Rp0 (Included)</span>
          </div>
          <div className="pt-2 flex justify-between text-base font-bold text-app-primary border-t border-gray-100">
            <span>Total Paid</span>
            <span className="text-[#4A6B53]">{formatIDR(order.total_amount)}</span>
          </div>
        </div>

        {/* Footer Notes & Barcode */}
        <div className="text-center pt-6 text-xs text-app-muted">
          <p className="font-medium text-app-primary">Thank you for visiting Maison Dango!</p>
          <p className="text-[11px] mt-1">Please keep this digital receipt as proof of purchase.</p>

          <div className="mt-4 font-mono text-[10px] tracking-widest text-app-muted select-none">
            ||| | ||||| || |||||| | |||| ||| |||||||
          </div>
          <span className="text-[9px] font-mono block mt-1">{order.tracking_token}</span>
        </div>
      </div>
    </div>
  );
};
