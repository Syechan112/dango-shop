import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Order, OrderStatus } from '../types';
import { api } from '../lib/api';
import { formatIDR } from '../lib/utils';
import { StatusBadge } from '../components/StatusBadge';
import {
  Clock,
  CheckCircle2,
  Receipt,
  RotateCw,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'framer-motion';

export const OrderTrackingPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchOrder = async () => {
    if (!token) return;
    setIsRefreshing(true);
    const ord = await api.getOrderByToken(token);
    if (ord) setOrder(ord);
    setTimeout(() => setIsRefreshing(false), 500);
  };

  useEffect(() => {
    fetchOrder();
    // Auto poll every 10s for status updates
    const interval = setInterval(fetchOrder, 10000);
    return () => clearInterval(interval);
  }, [token]);

  if (!order) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4">
        <div className="animate-pulse text-xs font-semibold text-app-muted">
          Loading order details...
        </div>
      </div>
    );
  }

  const steps: { status: OrderStatus; label: string; desc: string }[] = [
    {
      status: 'pending_payment',
      label: 'Order Placed',
      desc: 'Order created, awaiting QRIS payment',
    },
    {
      status: 'paid',
      label: 'Payment Verified',
      desc: 'Seller confirmed physical QRIS receipt',
    },
    {
      status: 'processing',
      label: 'Preparing Dango',
      desc: 'Charcoal grilling and artisan packaging',
    },
    {
      status: 'completed',
      label: 'Ready / Served',
      desc: 'Enjoy your fresh artisanal dango!',
    },
  ];

  const getStepState = (stepStatus: OrderStatus) => {
    const orderFlow = ['pending_payment', 'waiting_verification', 'paid', 'processing', 'completed'];
    const currentIdx = orderFlow.indexOf(order.order_status);
    const stepIdx = orderFlow.indexOf(stepStatus);

    if (order.order_status === 'cancelled' || order.order_status === 'expired') {
      return 'inactive';
    }
    if (currentIdx > stepIdx) return 'done';
    if (currentIdx === stepIdx) return 'current';
    return 'pending';
  };

  const isReceiptAccessible = order.payment_status === 'verified' || order.order_status === 'paid' || order.order_status === 'completed';

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-8 px-4 flex justify-center">
      <div className="max-w-xl w-full space-y-6">
        {/* Tracking Header */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <span className="text-xs text-app-muted uppercase tracking-wider block font-semibold">
                Order Tracking
              </span>
              <h1 className="text-lg font-bold font-mono text-app-primary">
                {order.order_number}
              </h1>
            </div>
            <StatusBadge status={order.order_status} />
          </div>

          <div className="pt-4 flex items-center justify-between text-xs text-app-secondary">
            <div>
              <span>Customer: </span>
              <strong className="text-app-primary">{order.customer_name}</strong>
            </div>
            <button
              type="button"
              onClick={fetchOrder}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 text-app-secondary hover:text-app-primary transition-colors"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh Status</span>
            </button>
          </div>
        </div>

        {/* Timeline Stepper */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
          <h2 className="text-xs font-bold text-app-primary uppercase tracking-wider mb-6">
            Live Order Journey
          </h2>

          <div className="space-y-6 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gray-100">
            {steps.map((st, i) => {
              const state = getStepState(st.status);
              return (
                <div key={st.status} className="relative flex items-start gap-4">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10 transition-colors ${
                      state === 'done'
                        ? 'bg-[#4A6B53] text-white shadow-tactile-sm'
                        : state === 'current'
                        ? 'bg-[#171717] text-white ring-4 ring-[#171717]/10'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {state === 'done' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <span>{i + 1}</span>
                    )}
                  </div>
                  <div className="flex-1 pt-0.5">
                    <h3
                      className={`text-xs sm:text-sm font-semibold ${
                        state === 'current' ? 'text-app-primary' : 'text-app-secondary'
                      }`}
                    >
                      {st.label}
                    </h3>
                    <p className="text-[11px] text-app-muted mt-0.5">{st.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Items Summary & Digital Struk Action */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#4A6B53]" />
              <h3 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                Order Items ({order.items?.length || 0})
              </h3>
            </div>
            <span className="text-xs font-mono font-bold text-app-primary">
              {formatIDR(order.total_amount)}
            </span>
          </div>

          <div className="divide-y divide-gray-50 mb-6">
            {order.items?.map((it) => (
              <div key={it.id} className="py-2.5 first:pt-0 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-app-primary block">{it.product_name}</span>
                  <span className="text-app-muted">
                    {it.quantity}x @ {formatIDR(it.unit_price)}
                  </span>
                  {it.variant_note && (
                    <span className="text-[10px] text-app-secondary block">({it.variant_note})</span>
                  )}
                </div>
                <span className="font-mono font-semibold text-app-primary">
                  {formatIDR(it.subtotal)}
                </span>
              </div>
            ))}
          </div>

          {/* Struk Digital Button */}
          {isReceiptAccessible ? (
            <Link
              to={`/order/receipt/${order.tracking_token}`}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#4A6B53] hover:bg-[#3d5945] text-white font-semibold text-xs transition-colors shadow-tactile-sm"
            >
              <Receipt className="w-4 h-4" />
              <span>View Official Digital Receipt</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-center text-xs text-app-muted">
              Digital receipt unlocks immediately once the seller verifies your QRIS payment.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
