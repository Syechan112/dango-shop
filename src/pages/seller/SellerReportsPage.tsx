import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { api } from '../../lib/api';
import { SalesReportMetrics } from '../../types';
import { formatIDR } from '../../lib/utils';
import { BarChart3, TrendingUp, DollarSign, ShoppingBag, Users, Calendar } from 'lucide-react';

export const SellerReportsPage: React.FC = () => {
  const [metrics, setMetrics] = useState<SalesReportMetrics | null>(null);

  useEffect(() => {
    async function loadMetrics() {
      const data = await api.getSalesReport();
      setMetrics(data);
    }
    loadMetrics();
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex">
      <SellerSidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-x-clip">
        <SellerHeader
          title="Sales & Operations Reports"
          subtitle="Verifiable transaction reporting and product velocity analytics"
        />

        <main className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 w-full flex-1">
          {/* Top 4 KPI Metrics (design-dango.md Section 10) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white rounded-xl border border-gray-200/80 p-4 sm:p-5 shadow-tactile-sm">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-app-muted block">
                Total Revenue
              </span>
              <div className="text-lg sm:text-2xl font-extrabold font-mono text-app-primary mt-1">
                {formatIDR(metrics?.totalRevenue || 0)}
              </div>
              <span className="text-[11px] text-emerald-600 font-medium inline-flex items-center gap-1 mt-1">
                <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                Verified QRIS only
              </span>
            </div>

            <div className="bg-white rounded-xl border border-gray-200/80 p-4 sm:p-5 shadow-tactile-sm">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-app-muted block">
                Total Orders
              </span>
              <div className="text-lg sm:text-2xl font-extrabold font-mono text-app-primary mt-1">
                {metrics?.totalOrders || 0}
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">Lifetime volume</span>
            </div>

            <div className="bg-white rounded-xl border border-gray-200/80 p-4 sm:p-5 shadow-tactile-sm">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-app-muted block">
                Average Order Value
              </span>
              <div className="text-lg sm:text-2xl font-extrabold font-mono text-app-primary mt-1">
                {formatIDR(metrics?.averageOrderValue || 0)}
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">Per checkout</span>
            </div>

            <div className="bg-white rounded-xl border border-gray-200/80 p-4 sm:p-5 shadow-tactile-sm">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-app-muted block">
                Customer Reach
              </span>
              <div className="text-lg sm:text-2xl font-extrabold font-mono text-app-primary mt-1">
                {metrics?.totalCustomers || 0}
              </div>
              <span className="text-[11px] text-app-muted mt-1 block">Unique guest buyers</span>
            </div>
          </div>

          {/* Best-Selling Products Performance */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-6 shadow-tactile-sm">
            <h3 className="text-xs font-bold text-app-primary uppercase tracking-wider mb-4 pb-3 border-b border-gray-100">
              Best-Selling Dango & Beverage Products
            </h3>

            <div className="divide-y divide-gray-100">
              {metrics?.bestSellingProducts.map((item, idx) => (
                <div key={item.product.id} className="py-3.5 first:pt-0 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-gray-100 text-app-secondary font-mono font-bold flex items-center justify-center text-xs">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="font-semibold text-app-primary block">{item.product.name}</span>
                      <span className="text-app-muted font-mono">{item.quantitySold} units sold</span>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-[#4A6B53]">
                    {formatIDR(item.totalRevenue)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
