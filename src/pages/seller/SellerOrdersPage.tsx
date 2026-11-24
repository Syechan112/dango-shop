import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { CustomModal } from '../../components/CustomModal';
import { api } from '../../lib/api';
import { Order, OrderStatus } from '../../types';
import { formatIDR } from '../../lib/utils';
import confetti from 'canvas-confetti';
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Phone,
  MessageSquare,
  ShieldCheck,
  Calendar,
  AlertCircle,
  Eye,
} from 'lucide-react';
import { motion } from 'framer-motion';

export const SellerOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Verification Checklist State (Strict PRD 4.6 & Design 7.4)
  const [chkMerchantFound, setChkMerchantFound] = useState(false);
  const [chkAmountMatches, setChkAmountMatches] = useState(false);
  const [chkNotUsedPreviously, setChkNotUsedPreviously] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const fetchOrders = async () => {
    const list = await api.getOrders();
    setOrders(list);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const openOrderDetail = (order: Order) => {
    setSelectedOrder(order);
    setChkMerchantFound(false);
    setChkAmountMatches(false);
    setChkNotUsedPreviously(false);
  };

  const handleVerify = async (action: 'confirm' | 'reject') => {
    if (!selectedOrder) return;
    setIsProcessing(true);
    try {
      const updated = await api.verifyPayment(selectedOrder.id, action);
      if (action === 'confirm') {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#4A6B53', '#F77F00', '#FCBF49', '#16A34A'],
        });
      }
      setSelectedOrder(updated);
      await fetchOrders();
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStatusTransition = async (newStatus: OrderStatus) => {
    if (!selectedOrder) return;
    setIsProcessing(true);
    try {
      const updated = await api.updateOrderStatus(selectedOrder.id, newStatus);
      setSelectedOrder(updated);
      await fetchOrders();
    } finally {
      setIsProcessing(false);
    }
  };

  // WhatsApp click-to-chat handoff generator (PRD 4.8)
  const generateWhatsAppLink = (ord: Order) => {
    const phone = ord.customer_phone ? ord.customer_phone.replace(/^0/, '62').replace(/\D/g, '') : '';
    const text = encodeURIComponent(
      `Halo Kak ${ord.customer_name}, terima kasih telah memesan di Maison Dango! Pesanan Anda #${ord.order_number} dengan total ${formatIDR(ord.total_amount)} status: ${ord.order_status.toUpperCase()}. Struk & pelacakan dapat dilihat di: ${window.location.origin}/order/track/${ord.tracking_token}`
    );
    return `https://wa.me/${phone}?text=${text}`;
  };

  const filteredOrders = orders.filter((o) => {
    const matchTab =
      activeTab === 'all'
        ? true
        : activeTab === 'pending'
        ? o.order_status === 'pending_payment' || o.order_status === 'waiting_verification'
        : activeTab === 'paid'
        ? o.order_status === 'paid'
        : activeTab === 'completed'
        ? o.order_status === 'completed'
        : o.order_status === activeTab;

    const matchSearch =
      o.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(searchQuery.toLowerCase());

    return matchTab && matchSearch;
  });

  const canConfirm = chkMerchantFound && chkAmountMatches && chkNotUsedPreviously;

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex">
      <SellerSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <SellerHeader
          title="Orders Management"
          subtitle="Process guest orders and verify physical QRIS payments"
        />

        <main className="p-6 lg:p-8 space-y-6 w-full flex-1">
          {/* Header Filters & Tabs (design-dango.md Section 7.2) */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Status Tabs */}
              <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 scrollbar-none">
                {[
                  { id: 'all', label: 'All Orders' },
                  { id: 'pending', label: 'Pending / Waiting' },
                  { id: 'paid', label: 'Paid' },
                  { id: 'processing', label: 'Processing' },
                  { id: 'completed', label: 'Completed' },
                  { id: 'cancelled', label: 'Cancelled' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                      activeTab === tab.id
                        ? 'bg-[#171717] text-white shadow-tactile-sm'
                        : 'text-app-secondary hover:text-app-primary hover:bg-gray-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by order ID or name..."
                  className="w-full pl-9 pr-3.5 py-2 bg-gray-50 rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:bg-white focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
                />
              </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto pt-2">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-app-muted uppercase tracking-wider font-semibold">
                    <th className="py-2.5 px-3">Order Number</th>
                    <th className="py-2.5 px-3">Customer</th>
                    <th className="py-2.5 px-3">Date & Time</th>
                    <th className="py-2.5 px-3">Items</th>
                    <th className="py-2.5 px-3">Total</th>
                    <th className="py-2.5 px-3">Payment</th>
                    <th className="py-2.5 px-3">Order Status</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-app-muted">
                        No orders match the current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((ord) => (
                      <tr
                        key={ord.id}
                        onClick={() => openOrderDetail(ord)}
                        className="hover:bg-gray-50/70 transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-3 font-mono font-bold text-app-primary">
                          {ord.order_number}
                        </td>
                        <td className="py-3 px-3 text-app-primary font-medium">
                          {ord.customer_name}
                        </td>
                        <td className="py-3 px-3 text-app-secondary font-mono text-[11px]">
                          {new Date(ord.created_at).toLocaleTimeString('id-ID', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td className="py-3 px-3 text-app-secondary">
                          {ord.items?.length || 1} items
                        </td>
                        <td className="py-3 px-3 font-mono font-bold text-app-primary">
                          {formatIDR(ord.total_amount)}
                        </td>
                        <td className="py-3 px-3">
                          <StatusBadge status={ord.payment_status} type="payment" size="sm" />
                        </td>
                        <td className="py-3 px-3">
                          <StatusBadge status={ord.order_status} size="sm" />
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openOrderDetail(ord);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border border-gray-200 text-app-secondary hover:text-app-primary hover:bg-gray-100"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Details</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Order Detail & Verification Modal (PRD 4.6 & Design 7.4) */}
      <CustomModal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={
          selectedOrder ? (
            <div className="flex items-center gap-3">
              <span className="font-mono">{selectedOrder.order_number}</span>
              <StatusBadge status={selectedOrder.order_status} size="sm" />
            </div>
          ) : (
            'Order Details'
          )
        }
        maxWidth="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Customer Info & Notes */}
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-app-muted">Customer Name:</span>
                <span className="font-semibold text-app-primary">{selectedOrder.customer_name}</span>
              </div>
              {selectedOrder.customer_phone && (
                <div className="flex items-center justify-between">
                  <span className="text-app-muted">Phone Number:</span>
                  <a
                    href={`tel:${selectedOrder.customer_phone}`}
                    className="font-mono text-app-primary hover:text-[#4A6B53] font-semibold"
                  >
                    {selectedOrder.customer_phone}
                  </a>
                </div>
              )}
              {selectedOrder.order_notes && (
                <div className="pt-2 border-t border-gray-200/60">
                  <span className="text-app-muted block mb-0.5">Customer Notes:</span>
                  <p className="text-app-primary italic font-medium">"{selectedOrder.order_notes}"</p>
                </div>
              )}
            </div>

            {/* Order Items Breakdown */}
            <div>
              <h4 className="text-xs font-bold text-app-primary uppercase tracking-wider mb-2">
                Order Items ({selectedOrder.items?.length || 0})
              </h4>
              <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
                {selectedOrder.items?.map((it) => (
                  <div key={it.id} className="p-3 bg-white flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-app-primary block">{it.product_name}</span>
                      <span className="text-app-muted">
                        {it.quantity} x {formatIDR(it.unit_price)}
                      </span>
                      {it.variant_note && (
                        <span className="text-[10px] text-app-secondary block italic">
                          ({it.variant_note})
                        </span>
                      )}
                    </div>
                    <span className="font-mono font-bold text-app-primary">
                      {formatIDR(it.subtotal)}
                    </span>
                  </div>
                ))}
                <div className="p-3 bg-gray-50 flex items-center justify-between text-xs font-bold">
                  <span>Grand Total</span>
                  <span className="text-sm font-mono text-[#4A6B53]">
                    {formatIDR(selectedOrder.total_amount)}
                  </span>
                </div>
              </div>
            </div>

            {/* SELLER PAYMENT VERIFICATION CHECKLIST (design-dango.md Section 7.4) */}
            <div className="p-4 rounded-xl border border-amber-200/80 bg-amber-50/40 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                  Payment Verification Checklist (QRIS Physical)
                </h4>
              </div>

              <p className="text-[11px] text-amber-800 leading-relaxed">
                Check merchant app (BCA/Mandiri/GoPay Merchant). Ensure exact nominal of{' '}
                <strong>{formatIDR(selectedOrder.total_amount)}</strong> has arrived before confirming.
              </p>

              <div className="space-y-2 pt-1 text-xs">
                <label className="flex items-center gap-2.5 text-app-primary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={chkMerchantFound}
                    disabled={selectedOrder.payment_status === 'verified'}
                    onChange={(e) => setChkMerchantFound(e.target.checked)}
                    className="w-4 h-4 rounded text-[#4A6B53] focus:ring-[#4A6B53]"
                  />
                  <span>Transaction confirmed in merchant settlement app</span>
                </label>

                <label className="flex items-center gap-2.5 text-app-primary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={chkAmountMatches}
                    disabled={selectedOrder.payment_status === 'verified'}
                    onChange={(e) => setChkAmountMatches(e.target.checked)}
                    className="w-4 h-4 rounded text-[#4A6B53] focus:ring-[#4A6B53]"
                  />
                  <span>Nominal matches {formatIDR(selectedOrder.total_amount)} exactly</span>
                </label>

                <label className="flex items-center gap-2.5 text-app-primary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={chkNotUsedPreviously}
                    disabled={selectedOrder.payment_status === 'verified'}
                    onChange={(e) => setChkNotUsedPreviously(e.target.checked)}
                    className="w-4 h-4 rounded text-[#4A6B53] focus:ring-[#4A6B53]"
                  />
                  <span>Reference timestamp not used for any other order</span>
                </label>
              </div>

              {/* Action Buttons for Verification */}
              {selectedOrder.payment_status !== 'verified' ? (
                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    disabled={!canConfirm || isProcessing}
                    onClick={() => handleVerify('confirm')}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-tactile-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Confirm Payment (Paid)
                  </button>
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleVerify('reject')}
                    className="px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 font-semibold text-xs transition-colors"
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <div className="p-2 rounded-lg bg-emerald-100/70 text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Payment verified on {new Date(selectedOrder.updated_at).toLocaleTimeString('id-ID')}</span>
                </div>
              )}
            </div>

            {/* Status Processing Transitions */}
            {selectedOrder.payment_status === 'verified' && (
              <div className="pt-2 border-t border-gray-100">
                <span className="text-xs font-semibold text-app-secondary uppercase tracking-wider block mb-2">
                  Update Preparation Status
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleStatusTransition('processing')}
                    disabled={selectedOrder.order_status === 'processing'}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      selectedOrder.order_status === 'processing'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-app-secondary hover:border-gray-300'
                    }`}
                  >
                    Set to Processing
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStatusTransition('completed')}
                    disabled={selectedOrder.order_status === 'completed'}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      selectedOrder.order_status === 'completed'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-app-secondary hover:border-gray-300'
                    }`}
                  >
                    Mark as Completed
                  </button>
                </div>
              </div>
            )}

            {/* WhatsApp Handoff Action (PRD 4.8) */}
            {selectedOrder.customer_phone && (
              <div className="pt-2 border-t border-gray-100">
                <a
                  href={generateWhatsAppLink(selectedOrder)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-tactile-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send WhatsApp Notification to Customer</span>
                </a>
              </div>
            )}
          </div>
        )}
      </CustomModal>
    </div>
  );
};
