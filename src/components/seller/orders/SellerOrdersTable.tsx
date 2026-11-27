import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { Order } from "../../../types";
import { formatIDR } from "../../../lib/utils";
import { StatusBadge } from "../../StatusBadge";

interface SellerOrdersTableProps {
  orders: Order[];
  onOpenOrderDetail: (order: Order) => void;
  pageSize?: number;
}

export const SellerOrdersTable: React.FC<SellerOrdersTableProps> = ({
  orders,
  onOpenOrderDetail,
  pageSize = 10,
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(orders.length / pageSize));
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * pageSize;
  const paginatedOrders = orders.slice(startIndex, startIndex + pageSize);

  if (orders.length === 0) {
    return (
      <div className="py-12 text-center text-xs text-app-muted">
        No orders match the current filter.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* MOBILE VIEW: Separated Cards with Bottom Status Bar */}
      <div className="md:hidden flex flex-col gap-2.5">
        {paginatedOrders.map((ord) => (
          <div
            key={ord.id}
            onClick={() => onOpenOrderDetail(ord)}
            className="p-3.5 rounded-xl bg-white border border-gray-200/80 active:bg-gray-50 transition-colors cursor-pointer flex flex-col gap-2.5"
          >
            {/* Baris 1: Order Number & Jam (Kiri) + Jumlah Item (Kanan) */}
            <div className="flex items-center justify-between gap-2 text-[11px] text-app-muted">
              <div className="flex items-center gap-1.5 font-mono">
                <span className="font-semibold text-app-secondary">
                  {ord.order_number}
                </span>
                <span>•</span>
                <span>
                  {new Date(ord.created_at).toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <span>{ord.items?.length || 1} items</span>
            </div>

            {/* Baris 2: Nama Customer (Kiri) & Total Harga (Kanan) */}
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-semibold text-app-primary truncate">
                {ord.customer_name}
              </p>
              <span className="font-mono text-sm font-bold text-app-primary shrink-0">
                {formatIDR(ord.total_amount)}
              </span>
            </div>

            {/* Baris 3 (Bawah): Pemisah Tipis + Status Badges */}
            <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
              <StatusBadge
                status={ord.payment_status}
                type="payment"
                size="sm"
              />
              <StatusBadge status={ord.order_status} size="sm" />
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW: Clean Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 text-[11px] text-app-muted">
              <th className="py-3 px-3 font-medium">Order</th>
              <th className="py-3 px-3 font-medium">Customer</th>
              <th className="py-3 px-3 font-medium">Time</th>
              <th className="py-3 px-3 font-medium">Items</th>
              <th className="py-3 px-3 font-medium">Total</th>
              <th className="py-3 px-3 font-medium">Payment</th>
              <th className="py-3 px-3 font-medium">Status</th>
              <th className="py-3 px-3 text-right font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/70">
            {paginatedOrders.map((ord) => (
              <tr
                key={ord.id}
                onClick={() => onOpenOrderDetail(ord)}
                className="group hover:bg-gray-50/60 transition-colors cursor-pointer"
              >
                <td className="py-3.5 px-3 font-mono font-semibold text-app-secondary group-hover:text-app-primary transition-colors">
                  {ord.order_number}
                </td>
                <td className="py-3.5 px-3 text-app-primary font-medium">
                  {ord.customer_name}
                </td>
                <td className="py-3.5 px-3 text-app-muted font-mono text-[11px]">
                  {new Date(ord.created_at).toLocaleTimeString("id-ID", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td className="py-3.5 px-3 text-app-muted">
                  {ord.items?.length || 1} items
                </td>
                <td className="py-3.5 px-3 font-mono font-bold text-app-primary">
                  {formatIDR(ord.total_amount)}
                </td>
                <td className="py-3.5 px-3">
                  <StatusBadge
                    status={ord.payment_status}
                    type="payment"
                    size="sm"
                  />
                </td>
                <td className="py-3.5 px-3">
                  <StatusBadge status={ord.order_status} size="sm" />
                </td>
                <td className="py-3.5 px-3 text-right">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenOrderDetail(ord);
                    }}
                    aria-label="View order details"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-app-muted hover:text-app-primary hover:bg-gray-100/80 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="text-app-muted text-[11px]">
            Menampilkan <span className="font-semibold text-app-primary">{startIndex + 1}</span> -{' '}
            <span className="font-semibold text-app-primary">
              {Math.min(startIndex + pageSize, orders.length)}
            </span>{' '}
            dari <span className="font-semibold text-app-primary">{orders.length}</span> pesanan
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={validPage <= 1}
              className="p-1.5 rounded-lg border border-gray-200 bg-white text-app-secondary hover:text-app-primary hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`min-w-[28px] h-7 px-2 rounded-lg font-mono text-xs font-semibold transition-colors ${
                  validPage === page
                    ? 'bg-[#171717] text-white shadow-xs'
                    : 'text-app-secondary hover:text-app-primary hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={validPage >= totalPages}
              className="p-1.5 rounded-lg border border-gray-200 bg-white text-app-secondary hover:text-app-primary hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
