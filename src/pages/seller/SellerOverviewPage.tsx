import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { api } from '../../lib/api';
import { Order, SalesReportMetrics, Product } from '../../types';
import { SellerWelcomeBanner } from '../../components/seller/overview/SellerWelcomeBanner';
import { SellerKpiGrid } from '../../components/seller/overview/SellerKpiGrid';
import { SalesChart, ChartPoint } from '../../components/seller/overview/SalesChart';
import { getChartData, OverviewPeriod } from '../../components/seller/overview/chartData';
import { RecentOrdersTable } from '../../components/seller/overview/RecentOrdersTable';
import { OverviewSideFeed } from '../../components/seller/overview/OverviewSideFeed';
import { QuickVerifyModal } from '../../components/seller/overview/QuickVerifyModal';
import { SellerOrderVerificationModal } from '../../components/seller/orders/SellerOrderVerificationModal';
import { formatIDR } from '../../lib/utils';
import { initialStore } from '../../lib/api/keys';
import confetti from 'canvas-confetti';

export const SellerOverviewPage: React.FC = () => {
  const [metrics, setMetrics] = useState<SalesReportMetrics | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [period, setPeriod] = useState<'today' | '7days' | '30days'>('7days');
  const [activeKpiFilter, setActiveKpiFilter] = useState<string>('all');
  const [hoveredChartPoint, setHoveredChartPoint] = useState<ChartPoint | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [quickVerifyOrder, setQuickVerifyOrder] = useState<Order | null>(null);
  const [detailOrder, setDetailOrder] = useState<Order | null>(null);
  const [chkMerchant, setChkMerchant] = useState(false);
  const [chkNominal, setChkNominal] = useState(false);
  const [chkUnused, setChkUnused] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const [dChkMerchant, setDChkMerchant] = useState(false);
  const [dChkAmount, setDChkAmount] = useState(false);
  const [dChkUnused, setDChkUnused] = useState(false);
  const [dProcessing, setDProcessing] = useState(false);

  const loadDashboardData = async () => {
    setIsRefreshing(true);
    const [m, ords, prods] = await Promise.all([
      api.getSalesReport(),
      api.getOrders(),
      api.getProducts(initialStore.id),
    ]);
    setMetrics(m);
    setRecentOrders(ords);
    setProducts(prods);
    setTimeout(() => setIsRefreshing(false), 400);
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const chartData = getChartData(period);
  const periodTotalRevenue = chartData.reduce((sum, d) => sum + d.amount, 0);

  const handleConfirmPayment = async () => {
    if (!quickVerifyOrder) return;
    setIsVerifying(true);
    try {
      await api.verifyPayment(quickVerifyOrder.id, 'confirm');
      setQuickVerifyOrder(null);
      await loadDashboardData();
    } finally {
      setIsVerifying(false);
    }
  };

  const handleOpenVerifyModal = (ord: Order) => {
    setQuickVerifyOrder(ord);
    setChkMerchant(false);
    setChkNominal(false);
    setChkUnused(false);
  };

  const handleOpenDetailModal = (ord: Order) => {
    setDetailOrder(ord);
    setDChkMerchant(false);
    setDChkAmount(false);
    setDChkUnused(false);
  };

  const handleDetailVerify = async (action: 'confirm' | 'reject') => {
    if (!detailOrder) return;
    setDProcessing(true);
    try {
      const updated = await api.verifyPayment(detailOrder.id, action);
      if (action === 'confirm') {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#4A6B53', '#F77F00', '#FCBF49', '#16A34A'],
        });
      }
      setDetailOrder(updated);
      await loadDashboardData();
    } finally {
      setDProcessing(false);
    }
  };

  const handleDetailStatusTransition = async (newStatus: string) => {
    if (!detailOrder) return;
    setDProcessing(true);
    try {
      const updated = await api.updateOrderStatus(detailOrder.id, newStatus as any);
      setDetailOrder(updated);
      await loadDashboardData();
    } finally {
      setDProcessing(false);
    }
  };

  const generateWhatsAppLink = (ord: Order) => {
    const phone = ord.customer_phone ? ord.customer_phone.replace(/^0/, '62').replace(/\D/g, '') : '';
    const text = encodeURIComponent(
      `Halo Kak ${ord.customer_name}, pesanan Anda #${ord.order_number} di Maison Dango dengan total ${formatIDR(ord.total_amount)} status: ${ord.order_status.toUpperCase()}. Struk: ${window.location.origin}/order/track/${ord.tracking_token}`
    );
    return `https://wa.me/${phone}?text=${text}`;
  };

  const canConfirmDetail = dChkMerchant && dChkAmount && dChkUnused;

  const filteredOrders = recentOrders.filter((ord) => {
    const matchSearch =
      ord.order_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customer_name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchKpi =
      activeKpiFilter === 'all'
        ? true
        : activeKpiFilter === 'pending'
          ? ord.order_status === 'pending_payment' || ord.order_status === 'waiting_verification'
          : activeKpiFilter === 'completed'
            ? ord.order_status === 'completed'
            : activeKpiFilter === 'paid'
              ? ord.order_status === 'paid'
              : true;

    return matchSearch && matchKpi;
  });

  const pendingCount = recentOrders.filter(
    (o) => o.order_status === 'pending_payment' || o.order_status === 'waiting_verification'
  ).length;

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex w-full">
      <SellerSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-x-clip">
        <SellerHeader
          title="Command Overview"
          subtitle="Real-time operational metrics, live QRIS transactions & sales velocity"
        />

        <main className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 w-full flex-1">
          <SellerWelcomeBanner pendingCount={pendingCount} isRefreshing={isRefreshing} onRefresh={loadDashboardData} />

          <SellerKpiGrid
            products={products}
            orders={recentOrders}
            metrics={metrics || undefined}
            activeKpiFilter={activeKpiFilter}
            onFilterChange={setActiveKpiFilter}
          />

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6 w-full">
            <div className="xl:col-span-8 space-y-4 sm:space-y-6 min-w-0">
              <SalesChart
                chartData={chartData}
                periodTotalRevenue={periodTotalRevenue}
                hoveredChartPoint={hoveredChartPoint}
                onHoverChange={setHoveredChartPoint}
                period={period}
                onPeriodChange={(nextPeriod) => {
                  setPeriod(nextPeriod);
                  setHoveredChartPoint(null);
                }}
              />

              <RecentOrdersTable
                orders={filteredOrders}
                searchQuery={searchQuery}
                activeKpiFilter={activeKpiFilter}
                onSearchChange={setSearchQuery}
                onVerifyClick={handleOpenVerifyModal}
                onViewOrder={handleOpenDetailModal}
              />
            </div>

            <OverviewSideFeed orders={recentOrders} products={products} />
          </div>
        </main>
      </div>

      <SellerOrderVerificationModal
        order={detailOrder}
        chkMerchantFound={dChkMerchant}
        chkAmountMatches={dChkAmount}
        chkNotUsedPreviously={dChkUnused}
        isProcessing={dProcessing}
        canConfirm={canConfirmDetail}
        onMerchantChange={setDChkMerchant}
        onAmountChange={setDChkAmount}
        onUnusedChange={setDChkUnused}
        onClose={() => setDetailOrder(null)}
        onConfirm={handleDetailVerify}
        onStatusTransition={handleDetailStatusTransition}
        generateWhatsAppLink={generateWhatsAppLink}
      />

      <QuickVerifyModal
        order={quickVerifyOrder}
        chkMerchant={chkMerchant}
        chkNominal={chkNominal}
        chkUnused={chkUnused}
        isVerifying={isVerifying}
        onMerchantChange={setChkMerchant}
        onNominalChange={setChkNominal}
        onUnusedChange={setChkUnused}
        onClose={() => setQuickVerifyOrder(null)}
        onConfirm={handleConfirmPayment}
      />
    </div>
  );
};
