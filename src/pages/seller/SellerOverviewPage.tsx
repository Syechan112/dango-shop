import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { CustomModal } from '../../components/CustomModal';
import { api } from '../../lib/api';
import { Order, SalesReportMetrics, Product, OrderStatus } from '../../types';
import { formatIDR } from '../../lib/utils';
import confetti from 'canvas-confetti';
import {
  Package,
  ShoppingBag,
  CheckCircle2,
  Users,
  TrendingUp,
  ArrowRight,
  AlertTriangle,
  Sparkles,
  QrCode,
  ShieldCheck,
  Check,
  Eye,
  RefreshCw,
  Search,
  Filter,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface ChartPoint {
  label: string;
  amount: number;
  ordersCount: number;
  heightPercent: number;
}

export const SellerOverviewPage: React.FC = () => {
  const [metrics, setMetrics] = useState<SalesReportMetrics | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [period, setPeriod] = useState<'today' | '7days' | '30days'>('7days');
  const [activeKpiFilter, setActiveKpiFilter] = useState<string>('all');
  const [hoveredChartPoint, setHoveredChartPoint] = useState<ChartPoint | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Quick Verification Modal state
  const [quickVerifyOrder, setQuickVerifyOrder] = useState<Order | null>(null);
  const [chkMerchant, setChkMerchant] = useState(false);
  const [chkNominal, setChkNominal] = useState(false);
  const [chkUnused, setChkUnused] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const loadDashboardData = async () => {
    setIsRefreshing(true);
    const [m, ords, prods] = await Promise.all([
      api.getSalesReport(),
      api.getOrders(),
      api.getProducts('store-dango-001'),
    ]);
    setMetrics(m);
    setRecentOrders(ords);
    setProducts(prods);
    setTimeout(() => setIsRefreshing(false), 400);
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Dynamic Chart Data based on active period
  const getChartData = (): ChartPoint[] => {
    if (period === 'today') {
      return [
        { label: '09:00', amount: 89000, ordersCount: 2, heightPercent: 35 },
        { label: '11:00', amount: 134000, ordersCount: 3, heightPercent: 55 },
        { label: '13:00', amount: 245000, ordersCount: 5, heightPercent: 90 },
        { label: '15:00', amount: 180000, ordersCount: 4, heightPercent: 70 },
        { label: '17:00', amount: 270000, ordersCount: 6, heightPercent: 100 },
        { label: '19:00', amount: 215000, ordersCount: 4, heightPercent: 80 },
        { label: '21:00', amount: 92000, ordersCount: 2, heightPercent: 40 },
      ];
    }
    if (period === '30days') {
      return [
        { label: 'Week 1', amount: 1450000, ordersCount: 32, heightPercent: 65 },
        { label: 'Week 2', amount: 1890000, ordersCount: 41, heightPercent: 85 },
        { label: 'Week 3', amount: 2240000, ordersCount: 48, heightPercent: 100 },
        { label: 'Week 4', amount: 1680000, ordersCount: 38, heightPercent: 75 },
      ];
    }
    // Default 7 days
    return [
      { label: 'Mon', amount: 280000, ordersCount: 6, heightPercent: 45 },
      { label: 'Tue', amount: 350000, ordersCount: 8, heightPercent: 60 },
      { label: 'Wed', amount: 210000, ordersCount: 5, heightPercent: 35 },
      { label: 'Thu', amount: 480000, ordersCount: 11, heightPercent: 80 },
      { label: 'Fri', amount: 520000, ordersCount: 12, heightPercent: 90 },
      { label: 'Sat', amount: 620000, ordersCount: 14, heightPercent: 100 },
      { label: 'Sun', amount: 410000, ordersCount: 9, heightPercent: 70 },
    ];
  };

  const chartData = getChartData();
  const periodTotalRevenue = chartData.reduce((sum, d) => sum + d.amount, 0);

  // Quick verify handler
  const handleConfirmPayment = async () => {
    if (!quickVerifyOrder) return;
    setIsVerifying(true);
    try {
      await api.verifyPayment(quickVerifyOrder.id, 'confirm');
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#4A6B53', '#F77F00', '#FCBF49', '#16A34A'],
      });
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

  const lowStockProducts = products.filter((p) => p.stock <= 15);
  const pendingCount = recentOrders.filter(
    (o) => o.order_status === 'pending_payment' || o.order_status === 'waiting_verification'
  ).length;

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex w-full">
      <SellerSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <SellerHeader
          title="Command Overview"
          subtitle="Real-time operational metrics, live QRIS transactions & sales velocity"
        />

        {/* Full-width interactive workspace */}
        <main className="p-6 lg:p-8 space-y-6 w-full flex-1">
          {/* Welcome Banner with Live Status & Refresh Action */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-[#4A6B53] tracking-wide uppercase">
                  Maison Dango • Live Store Terminal
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-app-primary">
                Good Morning, Sean!
              </h2>
              <p className="text-xs text-app-secondary max-w-2xl leading-relaxed">
                Here's what's happening with your store today.{' '}
                <strong className="text-orange-600 font-semibold">{pendingCount} orders</strong> are
                waiting for physical QRIS verification. Tap on any transaction to confirm settlement.
              </p>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <button
                type="button"
                onClick={loadDashboardData}
                disabled={isRefreshing}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-app-primary shadow-tactile-sm transition-colors"
                title="Refresh live metrics"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#4A6B53]' : ''}`} />
                <span>Sync Live</span>
              </button>

              <Link
                to="/seller/orders"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold shadow-tactile-sm transition-colors"
              >
                <span>Full Orders View</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Interactive KPI Filter Cards (Full 4-column layout) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              onClick={() => setActiveKpiFilter('all')}
              className={`p-4 rounded-xl border transition-all cursor-pointer shadow-tactile-sm ${
                activeKpiFilter === 'all'
                  ? 'bg-white border-[#4A6B53] ring-2 ring-[#4A6B53]/15'
                  : 'bg-white border-gray-200/80 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between text-app-muted mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-app-secondary">
                  Active Products
                </span>
                <span className="p-1.5 rounded-lg bg-gray-50 text-app-secondary">
                  <Package className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-app-primary">
                {products.length} Items
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">Live catalog menu</span>
            </div>

            <div
              onClick={() => setActiveKpiFilter('pending')}
              className={`p-4 rounded-xl border transition-all cursor-pointer shadow-tactile-sm ${
                activeKpiFilter === 'pending'
                  ? 'bg-white border-orange-500 ring-2 ring-orange-500/15'
                  : 'bg-white border-gray-200/80 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between text-app-muted mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-orange-800">
                  Pending Verification
                </span>
                <span className="p-1.5 rounded-lg bg-orange-50 text-orange-600">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-orange-600">
                {String(pendingCount).padStart(2, '0')} Orders
              </div>
              <span className="text-[11px] text-orange-700/80 mt-1 block font-medium">
                Click to filter table
              </span>
            </div>

            <div
              onClick={() => setActiveKpiFilter('completed')}
              className={`p-4 rounded-xl border transition-all cursor-pointer shadow-tactile-sm ${
                activeKpiFilter === 'completed'
                  ? 'bg-white border-emerald-500 ring-2 ring-emerald-500/15'
                  : 'bg-white border-gray-200/80 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between text-app-muted mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-app-secondary">
                  Completed Orders
                </span>
                <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-app-primary">
                {String(metrics?.completedOrdersCount || 0).padStart(2, '0')}
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">Successfully served</span>
            </div>

            <div
              onClick={() => setActiveKpiFilter('all')}
              className={`p-4 rounded-xl border transition-all cursor-pointer shadow-tactile-sm ${
                activeKpiFilter === 'all'
                  ? 'bg-white border-blue-500 ring-2 ring-blue-500/15'
                  : 'bg-white border-gray-200/80 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between text-app-muted mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-app-secondary">
                  Customer Reach
                </span>
                <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                  <Users className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-app-primary">
                {metrics?.totalCustomers || 0} Guests
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">QR code customers</span>
            </div>
          </div>

          {/* 2-Column Responsive Bento Layout for Desktop Screen */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 w-full">
            {/* Left Main Stream (8 cols on XL) */}
            <div className="xl:col-span-8 space-y-6">
              {/* Interactive Sales Overview Chart with Dynamic Tooltips */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
                  <div>
                    <span className="text-xs font-semibold text-app-muted uppercase tracking-wider block">
                      Revenue Velocity
                    </span>
                    <h3 className="text-base font-bold text-app-primary">Sales Analytics</h3>
                  </div>

                  {/* Period Switcher with Framer Motion layoutId */}
                  <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-xl text-xs font-semibold">
                    {(['today', '7days', '30days'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPeriod(p)}
                        className={`relative px-3.5 py-1.5 rounded-lg transition-colors ${
                          period === p ? 'text-app-primary' : 'text-app-secondary hover:text-app-primary'
                        }`}
                      >
                        {period === p && (
                          <motion.div
                            layoutId="period-switch"
                            className="absolute inset-0 bg-white rounded-lg shadow-tactile-sm"
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                          />
                        )}
                        <span className="relative z-10 capitalize">
                          {p === 'today' ? 'Today' : p === '7days' ? 'Last 7 Days' : 'Last 30 Days'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-4 space-y-2">
                    <span className="text-xs text-app-muted block">Period Verified Revenue</span>
                    <span className="text-2xl sm:text-3xl font-extrabold font-mono text-app-primary block">
                      {formatIDR(periodTotalRevenue)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                      <TrendingUp className="w-3.5 h-3.5" />
                      +22.5% vs baseline
                    </span>
                    <p className="text-[11px] text-app-secondary leading-relaxed pt-2">
                      Hover over any bar to view hourly/daily order breakdowns. Unsettled payments are
                      strictly filtered out.
                    </p>
                  </div>

                  {/* Interactive Bar Chart Visualization with Hover Tooltips */}
                  <div className="lg:col-span-8 flex flex-col justify-end h-52 pt-4">
                    {/* Hover Tooltip Box */}
                    <div className="h-7 mb-2 flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        {hoveredChartPoint ? (
                          <motion.div
                            key={hoveredChartPoint.label}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 4 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171717] text-white text-xs font-mono shadow-tactile-sm"
                          >
                            <span>{hoveredChartPoint.label}:</span>
                            <strong className="text-[#E9D8A6]">
                              {formatIDR(hoveredChartPoint.amount)}
                            </strong>
                            <span className="text-gray-400 text-[10px]">
                              ({hoveredChartPoint.ordersCount} orders)
                            </span>
                          </motion.div>
                        ) : (
                          <span className="text-[11px] text-app-muted">
                            Hover over bars to inspect details
                          </span>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex items-end gap-2 sm:gap-4 h-40 border-b border-gray-100 pb-1">
                      {chartData.map((point) => (
                        <div
                          key={point.label}
                          onMouseEnter={() => setHoveredChartPoint(point)}
                          onMouseLeave={() => setHoveredChartPoint(null)}
                          className="flex-1 flex flex-col items-center gap-2 h-full justify-end cursor-pointer group"
                        >
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${point.heightPercent}%` }}
                            transition={{ type: 'spring', damping: 20, stiffness: 220 }}
                            className="w-full max-w-[42px] bg-[#4A6B53]/25 group-hover:bg-[#4A6B53] rounded-t-lg transition-colors"
                          />
                          <span className="text-[11px] font-medium text-app-secondary group-hover:text-app-primary">
                            {point.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Orders Table with Instant Search & Inline 1-Click Action */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                  <div>
                    <h3 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                      Recent Transactions ({filteredOrders.length})
                    </h3>
                    {activeKpiFilter !== 'all' && (
                      <span className="text-[11px] text-app-muted">
                        Filtered by: <span className="font-semibold text-app-primary">{activeKpiFilter}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="relative w-full sm:w-56">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search order or guest..."
                        className="w-full pl-8 pr-3 py-1.5 bg-gray-50 rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:bg-white focus:border-[#4A6B53]"
                      />
                    </div>

                    <Link
                      to="/seller/orders"
                      className="text-xs font-semibold text-[#4A6B53] hover:underline shrink-0"
                    >
                      View All →
                    </Link>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-gray-100 text-app-muted uppercase tracking-wider font-semibold">
                        <th className="py-2.5 px-3">Order Number</th>
                        <th className="py-2.5 px-3">Customer</th>
                        <th className="py-2.5 px-3">Items</th>
                        <th className="py-2.5 px-3">Total</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3 text-right">Quick Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-app-muted">
                            No orders match current criteria.
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.slice(0, 6).map((ord) => (
                          <tr key={ord.id} className="hover:bg-gray-50/70 transition-colors">
                            <td className="py-3 px-3 font-mono font-bold text-app-primary">
                              {ord.order_number}
                            </td>
                            <td className="py-3 px-3">
                              <span className="font-medium text-app-primary block">
                                {ord.customer_name}
                              </span>
                              {ord.customer_phone && (
                                <span className="text-[10px] text-app-muted font-mono">
                                  {ord.customer_phone}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-3 text-app-secondary">
                              {ord.items?.length || 1} item(s)
                            </td>
                            <td className="py-3 px-3 font-mono font-bold text-app-primary">
                              {formatIDR(ord.total_amount)}
                            </td>
                            <td className="py-3 px-3">
                              <StatusBadge status={ord.order_status} size="sm" />
                            </td>
                            <td className="py-3 px-3 text-right">
                              {ord.payment_status === 'pending' ? (
                                <button
                                  type="button"
                                  onClick={() => handleOpenVerifyModal(ord)}
                                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold text-[11px] shadow-tactile-sm transition-colors"
                                >
                                  <ShieldCheck className="w-3 h-3" />
                                  <span>Verify QRIS</span>
                                </button>
                              ) : (
                                <Link
                                  to="/seller/orders"
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-app-secondary hover:text-app-primary"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Inspect</span>
                                </Link>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Analytical & Operational Column (4 cols on XL) */}
            <div className="xl:col-span-4 space-y-6">
              {/* Live Physical QRIS Merchant Settlement Monitor */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-[#4A6B53]" />
                    <h4 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                      Physical QRIS Feed
                    </h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    SETTLEMENT ACTIVE
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3 mb-4">
                  <img
                    src="/images/qris/qris.jpeg"
                    alt="Active QRIS"
                    className="w-12 h-12 rounded-lg object-contain bg-white border border-gray-200 p-0.5 shrink-0"
                  />
                  <div>
                    <span className="text-xs font-bold text-app-primary block">
                      Maison Dango Static QRIS
                    </span>
                    <span className="text-[11px] text-app-muted font-mono block">
                      BCA / GoPay Merchant • 15m Expiry
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="text-[11px] font-semibold text-app-muted uppercase tracking-wider block">
                    Recent Settlement Activity
                  </span>
                  {recentOrders.slice(0, 3).map((ord) => (
                    <div
                      key={ord.id}
                      className="p-2.5 rounded-xl border border-gray-100 bg-gray-50/50 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-mono font-semibold text-app-primary block">
                          {ord.order_number}
                        </span>
                        <span className="text-[11px] text-app-muted">
                          {ord.customer_name} • {formatIDR(ord.total_amount)}
                        </span>
                      </div>
                      <StatusBadge status={ord.payment_status} type="payment" size="sm" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Best-Selling Menu Performance with Progress Bars */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
                <div className="flex items-center gap-2 pb-3 border-b border-gray-100 mb-4">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <h4 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                    Menu Popularity Velocity
                  </h4>
                </div>

                <div className="space-y-4">
                  {products.slice(0, 3).map((prod, idx) => {
                    const progress = idx === 0 ? 88 : idx === 1 ? 65 : 45;
                    return (
                      <div key={prod.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-app-primary flex items-center gap-2">
                            <span className="w-5 h-5 rounded-md bg-gray-100 text-app-primary font-mono text-[11px] flex items-center justify-center font-bold">
                              {idx + 1}
                            </span>
                            {prod.name}
                          </span>
                          <span className="font-mono font-bold text-[#4A6B53]">
                            {formatIDR(prod.price)}
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-[#4A6B53] rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Inventory Stock Monitor */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    <h4 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                      Inventory Status
                    </h4>
                  </div>
                  <Link
                    to="/seller/products"
                    className="text-[11px] font-semibold text-[#4A6B53] hover:underline"
                  >
                    Edit Stock →
                  </Link>
                </div>

                <div className="space-y-2">
                  {products.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between text-xs p-2 rounded-lg bg-gray-50 border border-gray-100"
                    >
                      <span className="font-medium text-app-primary truncate max-w-[170px]">
                        {p.name}
                      </span>
                      <span className="font-mono font-bold text-app-primary">
                        {p.stock} skewers left
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* 1-Click Interactive QRIS Verification Modal with Confetti trigger */}
      <CustomModal
        isOpen={Boolean(quickVerifyOrder)}
        onClose={() => setQuickVerifyOrder(null)}
        title={
          quickVerifyOrder ? (
            <div className="flex items-center gap-2 font-mono">
              <span>Verify Payment: {quickVerifyOrder.order_number}</span>
            </div>
          ) : (
            'Payment Verification'
          )
        }
        maxWidth="md"
      >
        {quickVerifyOrder && (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-app-muted">Customer:</span>
                <span className="font-bold text-app-primary">{quickVerifyOrder.customer_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-app-muted">Expected Nominal:</span>
                <span className="font-mono font-extrabold text-base text-[#4A6B53]">
                  {formatIDR(quickVerifyOrder.total_amount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-app-muted">Payment Method:</span>
                <span className="text-app-primary font-medium">Physical QRIS Scan</span>
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-2.5 p-4 rounded-xl bg-amber-50/60 border border-amber-200/70 text-xs">
              <span className="font-bold text-amber-900 block mb-1 uppercase tracking-wider">
                Seller Merchant Checklist:
              </span>

              <label className="flex items-center gap-2.5 cursor-pointer text-app-primary">
                <input
                  type="checkbox"
                  checked={chkMerchant}
                  onChange={(e) => setChkMerchant(e.target.checked)}
                  className="w-4 h-4 rounded text-[#4A6B53]"
                />
                <span>Transaction found on merchant mobile app</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-app-primary">
                <input
                  type="checkbox"
                  checked={chkNominal}
                  onChange={(e) => setChkNominal(e.target.checked)}
                  className="w-4 h-4 rounded text-[#4A6B53]"
                />
                <span>Nominal matches {formatIDR(quickVerifyOrder.total_amount)} exactly</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer text-app-primary">
                <input
                  type="checkbox"
                  checked={chkUnused}
                  onChange={(e) => setChkUnused(e.target.checked)}
                  className="w-4 h-4 rounded text-[#4A6B53]"
                />
                <span>Not used for any previous transaction</span>
              </label>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setQuickVerifyOrder(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-app-secondary hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!chkMerchant || !chkNominal || !chkUnused || isVerifying}
                onClick={handleConfirmPayment}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-tactile-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isVerifying ? 'Confirming...' : 'Confirm & Release Dango'}
              </button>
            </div>
          </div>
        )}
      </CustomModal>
    </div>
  );
};
