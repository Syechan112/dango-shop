import React from "react";
import { ArrowRight, Eye, Search, ShieldCheck, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Order } from "../../../types";
import { formatIDR } from "../../../lib/utils";
import { StatusBadge } from "../../StatusBadge";

interface RecentOrdersTableProps {
  orders: Order[];
  searchQuery: string;
  activeKpiFilter: string;
  onSearchChange: (query: string) => void;
  onVerifyClick: (order: Order) => void;
  onViewOrder: (order: Order) => void;
}

const FILTER_LABELS: Record<string, string> = {
  pending: "Perlu Verifikasi",
  completed: "Pesanan Selesai",
  paid: "Sudah Dibayar",
};

export const RecentOrdersTable: React.FC<RecentOrdersTableProps> = ({
  orders,
  searchQuery,
  activeKpiFilter,
  onSearchChange,
  onVerifyClick,
  onViewOrder,
}) => {
  const getItemCount = (ord: Order) =>
    ord.items?.reduce((sum, item) => sum + item.quantity, 0) || 1;

  const isNeedsVerification = (ord: Order) =>
    ord.payment_status === "pending" ||
    ord.order_status === "pending_payment" ||
    ord.order_status === "waiting_verification";

  return (
    <section className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-tactile-sm space-y-4">
      {/* Header & Pencarian */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 pb-4 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold tracking-tight text-app-primary">
              Transaksi Terbaru
            </h3>
            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-app-secondary">
              {orders.length}
            </span>
          </div>

          {activeKpiFilter !== "all" && (
            <p className="text-[11px] text-app-muted mt-0.5">
              Filter aktif:{" "}
              <span className="font-semibold text-[#4A6B53]">
                {FILTER_LABELS[activeKpiFilter] || activeKpiFilter}
              </span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari pesanan atau nama..."
              className="w-full pl-8 pr-7 py-2 sm:py-1.5 bg-gray-50/80 rounded-xl border border-gray-200/90 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:bg-white focus:border-[#4A6B53] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-app-muted hover:text-app-primary cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <Link
            to="/seller/orders"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A6B53] hover:text-[#3B5743] shrink-0 transition-colors"
          >
            <span>Semua</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Tampilan Kartu Mobile */}
      <div className="md:hidden space-y-3">
        {orders.length === 0 ?
          <div className="py-10 text-center text-xs text-app-muted">
            Tidak ada pesanan yang sesuai dengan pencarian atau filter.
          </div>
        : orders.slice(0, 6).map((ord) => (
                <div
                  key={ord.id}
                  onClick={() => onViewOrder(ord)}
                  className="p-4 rounded-xl border border-gray-200/80 bg-white space-y-3 text-xs cursor-pointer hover:border-[#4A6B53]/50 active:bg-gray-50 transition-all"
                >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-app-primary">
                  {ord.order_number}
                </span>
                <StatusBadge status={ord.order_status} size="sm" />
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-semibold text-app-primary block truncate">
                    {ord.customer_name}
                  </span>
                  <span className="text-[11px] text-app-muted block mt-0.5">
                    {getItemCount(ord)} item
                    {ord.customer_phone ? ` • ${ord.customer_phone}` : ""}
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-app-primary tabular-nums shrink-0">
                  {formatIDR(ord.total_amount)}
                </span>
              </div>

              <div className="pt-2.5 border-t border-gray-100 flex justify-end">
                {isNeedsVerification(ord) ?
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onVerifyClick(ord); }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 active:scale-[0.99] text-white font-semibold text-xs shadow-tactile-sm transition-all cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verifikasi QRIS</span>
                  </button>
                : <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onViewOrder(ord); }}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 bg-gray-50/60 hover:bg-gray-100/70 text-xs font-semibold text-app-secondary hover:text-app-primary transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Detail Pesanan</span>
                  </button>
                }
              </div>
            </div>
          ))
        }
      </div>

      {/* Tampilan Tabel Desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 text-[11px] font-mono text-app-muted uppercase tracking-wider">
              <th className="py-2.5 px-3 font-semibold">No. Pesanan</th>
              <th className="py-2.5 px-3 font-semibold">Pemesan</th>
              <th className="py-2.5 px-3 font-semibold">Jumlah</th>
              <th className="py-2.5 px-3 font-semibold">Total</th>
              <th className="py-2.5 px-3 font-semibold">Status</th>
              <th className="py-2.5 px-3 font-semibold text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.length === 0 ?
              <tr>
                <td colSpan={6} className="py-10 text-center text-app-muted">
                  Tidak ada pesanan yang sesuai dengan pencarian atau filter.
                </td>
              </tr>
            : orders.slice(0, 6).map((ord) => (
                <tr
                  key={ord.id}
                  onClick={() => onViewOrder(ord)}
                  className="hover:bg-gray-50/70 transition-colors cursor-pointer"
                >
                  <td className="py-3.5 px-3 font-mono font-bold text-app-primary">
                    {ord.order_number}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="font-semibold text-app-primary block">
                      {ord.customer_name}
                    </span>
                    {ord.customer_phone && (
                      <span className="text-[11px] text-app-muted font-mono">
                        {ord.customer_phone}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-3 text-app-secondary">
                    {getItemCount(ord)} item
                  </td>
                  <td className="py-3.5 px-3 font-mono font-bold text-app-primary tabular-nums">
                    {formatIDR(ord.total_amount)}
                  </td>
                  <td className="py-3.5 px-3">
                    <StatusBadge status={ord.order_status} size="sm" />
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    {isNeedsVerification(ord) ?
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); onVerifyClick(ord); }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 active:scale-[0.98] text-white font-semibold text-[11px] shadow-tactile-sm transition-all cursor-pointer"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Verifikasi QRIS</span>
                      </button>
                    : <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); onViewOrder(ord); }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-app-secondary hover:text-app-primary hover:bg-gray-100/80 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Detail</span>
                      </button>
                    }
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </section>
  );
};
