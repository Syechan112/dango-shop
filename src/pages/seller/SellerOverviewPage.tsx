import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { api } from '../../lib/api';
import { Order, SalesReportMetrics, Product } from '../../types';
import { formatIDR } from '../../lib/utils';
import {
  Package,
  ShoppingBag,
  CheckCircle2,
  Users,
  TrendingUp,
  ArrowRight,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const SellerOverviewPage: React.FC = () => {
  const [metrics, setMetrics] = useState<SalesReportMetrics | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [period, setPeriod] = useState<'today' | '7days' | '30days'>('7days');

  useEffect(() => {
    async function loadDashboardData() {
      const [m, ords, prods] = await Promise.all([
        api.getSalesReport(),
        api.getOrders(),
        api.getProducts('store-dango-001'),
      ]);
      setMetrics(m);
      setRecentOrders(ords.slice(0, 5));
      setProducts(prods);
    }
    loadDashboardData();
  }, []);

  const lowStockProducts = products.filter((p) => p.stock <= 15);

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex">
      <SellerSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <SellerHeader
          title="Dashboard Overview"
          subtitle="Real-time operational metrics and order stream"
        />

        <main className="p-6 space-y-6 max-w-7xl">
          {/* Welcome Greeting Banner (as per design-dango.md Section 6.1) */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-[#4A6B53] tracking-wide uppercase block mb-1">
                Store Operations • Maison Dango
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-app-primary">
                Good Morning, Sean!
              </h2>
              <p className="text-xs text-app-secondary mt-1">
                Here's what's happening with your store today. 3 orders are waiting for physical QRIS verification.
              </p>
            </div>

            <Link
              to="/seller/orders"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold shadow-tactile-sm transition-colors"
            >
              <span>Manage Pending Orders</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 4 Statistics Cards (design-dango.md Section 6.2) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-200/80 p-4 shadow-tactile-sm">
              <div className="flex items-center justify-between text-app-muted mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-app-secondary">
                  Total Products
                </span>
                <span className="p-1.5 rounded-lg bg-gray-50 text-app-secondary">
                  <Package className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-app-primary">
                {products.length}
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">Active catalog items</span>
            </div>

            <div className="bg-white rounded-xl border border-gray-200/80 p-4 shadow-tactile-sm">
              <div className="flex items-center justify-between text-app-muted mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-app-secondary">
                  Pending Orders
                </span>
                <span className="p-1.5 rounded-lg bg-orange-50 text-orange-600">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-orange-600">
                {String(metrics?.pendingOrdersCount || 0).padStart(2, '0')}
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">Awaiting confirmation</span>
            </div>

            <div className="bg-white rounded-xl border border-gray-200/80 p-4 shadow-tactile-sm">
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
              <span className="text-[11px] text-app-muted mt-1 block">Fulfilled transactions</span>
            </div>

            <div className="bg-white rounded-xl border border-gray-200/80 p-4 shadow-tactile-sm">
              <div className="flex items-center justify-between text-app-muted mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-app-secondary">
                  Total Customers
                </span>
                <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                  <Users className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-extrabold font-mono text-app-primary">
                {metrics?.totalCustomers || 0}
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">Guest buyers reached</span>
            </div>
          </div>

          {/* Sales Report Section (design-dango.md Section 6.3) */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
              <div>
                <span className="text-xs font-semibold text-app-muted uppercase tracking-wider block">
                  Analytical Overview
                </span>
                <h3 className="text-base font-bold text-app-primary">Sales Overview</h3>
              </div>

              {/* Period Selector Tabs */}
              <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPeriod('today')}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    period === 'today' ? 'bg-white text-app-primary shadow-tactile-sm' : 'text-app-secondary hover:text-app-primary'
                  }`}
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setPeriod('7days')}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    period === '7days' ? 'bg-white text-app-primary shadow-tactile-sm' : 'text-app-secondary hover:text-app-primary'
                  }`}
                >
                  Last 7 Days
                </button>
                <button
                  type="button"
                  onClick={() => setPeriod('30days')}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    period === '30days' ? 'bg-white text-app-primary shadow-tactile-sm' : 'text-app-secondary hover:text-app-primary'
                  }`}
                >
                  Last 30 Days
                </button>
              </div>
            </div>

            <div className="pt-5 grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <span className="text-xs text-app-muted block">Total Verified Revenue</span>
                <span className="text-2xl font-extrabold font-mono text-app-primary block mt-1">
                  {formatIDR(metrics?.totalRevenue || 0)}
                </span>
                <span className="text-[11px] text-emerald-600 font-medium inline-flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  +18.4% vs last week
                </span>
                <p className="text-[11px] text-app-secondary mt-2 leading-relaxed">
                  Only verified QRIS transactions are calculated. Unverified or expired orders are strictly excluded.
                </p>
              </div>

              {/* Minimalist Visual Sales Chart Bars */}
              <div className="md:col-span-3 flex items-end gap-3 h-44 pt-6 border-b sm:border-b-0 sm:border-l border-gray-100 sm:pl-6">
                {[
                  { day: 'Mon', amount: 280000, h: '45%' },
                  { day: 'Tue', amount: 350000, h: '60%' },
                  { day: 'Wed', amount: 210000, h: '35%' },
                  { day: 'Thu', amount: 480000, h: '80%' },
                  { day: 'Fri', amount: 520000, h: '90%' },
                  { day: 'Sat', amount: 620000, h: '100%' },
                  { day: 'Sun', amount: 410000, h: '70%' },
                ].map((bar) => (
                  <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <div className="text-[10px] font-mono text-app-muted opacity-0 group-hover:opacity-100 transition-opacity">
                      {formatIDR(bar.amount)}
                    </div>
                    <div
                      style={{ height: bar.h }}
                      className="w-full max-w-[36px] bg-[#4A6B53]/20 group-hover:bg-[#4A6B53] rounded-t-lg transition-colors"
                    />
                    <span className="text-[11px] font-medium text-app-secondary">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Insights & Recent Orders (design-dango.md Section 6.4 & 6.5) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Orders Table */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <h3 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                  Recent Orders
                </h3>
                <Link
                  to="/seller/orders"
                  className="text-xs font-semibold text-[#4A6B53] hover:underline"
                >
                  View All Orders →
                </Link>
              </div>

              <div className="overflow-x-auto mt-2">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-gray-100 text-app-muted uppercase tracking-wider font-semibold">
                      <th className="py-2.5 px-3">Order ID</th>
                      <th className="py-2.5 px-3">Customer</th>
                      <th className="py-2.5 px-3">Total</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {recentOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-gray-50/70 transition-colors">
                        <td className="py-3 px-3 font-mono font-semibold text-app-primary">
                          {ord.order_number}
                        </td>
                        <td className="py-3 px-3 text-app-secondary font-medium">
                          {ord.customer_name}
                        </td>
                        <td className="py-3 px-3 font-mono font-semibold text-app-primary">
                          {formatIDR(ord.total_amount)}
                        </td>
                        <td className="py-3 px-3">
                          <StatusBadge status={ord.order_status} size="sm" />
                        </td>
                        <td className="py-3 px-3 text-right">
                          <Link
                            to="/seller/orders"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-app-primary hover:text-[#4A6B53]"
                          >
                            <span>Verify</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Operational Insights */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <h4 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                    Best-Selling Item
                  </h4>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <span className="text-2xl">🍡</span>
                  <div>
                    <h5 className="text-xs font-semibold text-app-primary">
                      Mitarashi Dango Skewer
                    </h5>
                    <span className="text-[11px] text-app-secondary block">
                      34 orders fulfilled this week
                    </span>
                  </div>
                </div>
              </div>

              {/* Low Stock Alert */}
              <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  <h4 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                    Low Stock Alert
                  </h4>
                </div>

                <div className="space-y-2">
                  {lowStockProducts.slice(0, 3).map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between text-xs p-2 rounded-lg bg-orange-50/50 border border-orange-100"
                    >
                      <span className="font-medium text-app-primary truncate max-w-[150px]">
                        {p.name}
                      </span>
                      <span className="font-mono font-bold text-orange-700">
                        {p.stock} left
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
