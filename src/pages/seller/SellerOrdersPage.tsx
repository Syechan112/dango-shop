import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { api } from '../../lib/api';
import { Order, OrderStatus } from '../../types';
import { formatIDR } from '../../lib/utils';
import confetti from 'canvas-confetti';
import { SellerOrdersHeader } from '../../components/seller/orders/SellerOrdersHeader';
import { SellerOrdersTable } from '../../components/seller/orders/SellerOrdersTable';
import { SellerOrderVerificationModal } from '../../components/seller/orders/SellerOrderVerificationModal';

export const SellerOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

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

      <div className="flex-1 flex flex-col min-w-0 overflow-x-clip">
        <SellerHeader
          title="Orders Management"
          subtitle="Process guest orders and verify physical QRIS payments"
        />

        <main className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 w-full flex-1">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-5 shadow-tactile-sm space-y-4">
            <SellerOrdersHeader
              activeTab={activeTab}
              onTabChange={setActiveTab}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            <SellerOrdersTable
              orders={filteredOrders}
              onOpenOrderDetail={openOrderDetail}
            />
          </div>
        </main>
      </div>

      <SellerOrderVerificationModal
        order={selectedOrder}
        chkMerchantFound={chkMerchantFound}
        chkAmountMatches={chkAmountMatches}
        chkNotUsedPreviously={chkNotUsedPreviously}
        isProcessing={isProcessing}
        canConfirm={canConfirm}
        onMerchantChange={setChkMerchantFound}
        onAmountChange={setChkAmountMatches}
        onUnusedChange={setChkNotUsedPreviously}
        onClose={() => setSelectedOrder(null)}
        onConfirm={handleVerify}
        onStatusTransition={(status) => handleStatusTransition(status as OrderStatus)}
        generateWhatsAppLink={generateWhatsAppLink}
      />
    </div>
  );
};
