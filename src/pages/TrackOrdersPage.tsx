import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, ReceiptText } from "lucide-react";
import { Order } from "../types";
import { api } from "../lib/api";
import { formatIDR } from "../lib/utils";
import { StatusBadge } from "../components/StatusBadge";
import { Skeleton } from "../components/ui/Skeleton";

const GUEST_TOKENS_KEY = "dango_guest_order_tokens";

function getSavedTokens(): string[] {
  try {
    const raw = localStorage.getItem(GUEST_TOKENS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export const TrackOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      const tokens = getSavedTokens();
      if (tokens.length === 0) {
        if (isMounted) {
          setOrders([]);
          setIsLoading(false);
        }
        return;
      }

      try {
        const results = await Promise.all(
          tokens.map((t) => api.getOrderByToken(t)),
        );
        const valid = results
          .filter((o): o is Order => o !== null)
          .sort(
            (a, b) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime(),
          );

        if (isMounted) setOrders(valid);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-[100dvh] bg-[#F3F4F6] py-6 sm:py-10 px-4">
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center gap-3 mb-6">
            <Skeleton className="w-9 h-9 rounded-full shrink-0" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-3 w-32" />
            </div>
          </div>

          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200/80 p-4 space-y-3"
            >
              <div className="flex justify-between">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3.5 w-14" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-4 w-24" />
              </div>
              <div className="pt-2.5 border-t border-gray-100 flex justify-between">
                <Skeleton className="h-4 w-16 rounded-full" />
                <Skeleton className="h-4 w-20 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-[100dvh] bg-[#F3F4F6] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl border border-gray-200/80 p-8 text-center max-w-sm w-full shadow-tactile-sm">
          <div className="w-12 h-12 rounded-2xl bg-gray-100 text-app-muted flex items-center justify-center mx-auto mb-4">
            <ReceiptText className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-app-primary">
            No Orders Yet
          </h2>
          <p className="text-xs text-app-secondary mt-1.5 mb-6 leading-relaxed">
            Your active and past orders on this device will appear here
            automatically.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold transition-colors"
          >
            Browse Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#F3F4F6] py-6 sm:py-10 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header: Tombol Back di Samping Kiri */}
        <div className="mb-6 flex items-center gap-3">
          <Link
            to="/"
            aria-label="Back to catalog"
            title="Back to catalog"
            className="w-9 h-9 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-app-secondary hover:text-app-primary hover:border-gray-300 active:scale-95 transition-all shrink-0 shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-app-primary tracking-tight leading-tight">
              Track Your Orders
            </h1>
            <p className="text-xs text-app-secondary mt-0.5">
              {orders.length} order{orders.length > 1 ? "s" : ""} saved on this
              device
            </p>
          </div>
        </div>

        {/* Order Cards */}
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/order/track/${order.tracking_token}`}
              className="block bg-white rounded-2xl border border-gray-200/80 p-4 shadow-tactile-sm hover:border-[#4A6B53]/50 active:bg-gray-50/70 transition-all group"
            >
              {/* Baris 1: Nomor Order & Waktu */}
              <div className="flex items-center justify-between gap-2 text-[11px] text-app-muted mb-1.5">
                <div className="flex items-center gap-1.5 font-mono">
                  <span className="font-semibold text-app-secondary">
                    {order.order_number}
                  </span>
                  <span>•</span>
                  <span>
                    {new Date(order.created_at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-app-muted group-hover:text-app-primary transition-colors">
                  <span>Details</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              {/* Baris 2: Nama Customer & Total Harga */}
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-semibold text-app-primary truncate">
                  {order.customer_name}
                </p>
                <span className="font-mono text-sm font-bold text-app-primary shrink-0">
                  {formatIDR(order.total_amount)}
                </span>
              </div>

              {/* Baris 3: Status Pembayaran & Status Pesanan */}
              <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
                <StatusBadge
                  status={order.payment_status}
                  type="payment"
                  size="sm"
                />
                <StatusBadge status={order.order_status} size="sm" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
