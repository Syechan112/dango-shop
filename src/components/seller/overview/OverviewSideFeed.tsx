import React from "react";
import { QrCode, Sparkles, Package, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Order, Product } from "../../../types";
import { formatIDR } from "../../../lib/utils";
import { StatusBadge } from "../../StatusBadge";

interface OverviewSideFeedProps {
  orders: Order[];
  products: Product[];
}

export const OverviewSideFeed: React.FC<OverviewSideFeedProps> = ({
  orders,
  products,
}) => {
  return (
    <aside className="space-y-5 sm:space-y-6 min-w-0">
      {/* Kartu Status QRIS */}
      <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-gray-100 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <QrCode className="w-4 h-4 text-[#4A6B53] shrink-0" />
            <h4 className="text-xs font-mono font-bold text-app-primary uppercase tracking-wider truncate">
              Terminal QRIS
            </h4>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#4A6B53]/10 text-[#4A6B53] shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4A6B53] animate-pulse" />
            Aktif
          </span>
        </div>

        {/* Preview QRIS Gerai */}
        <div className="p-3 rounded-xl bg-gray-50/80 border border-gray-200/60 flex items-center gap-3 mb-4">
          <img
            src="/images/qris/qris.jpeg"
            alt="QRIS Maison Dango"
            className="w-12 h-12 rounded-lg object-contain bg-white border border-gray-200/80 p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <span className="text-xs font-bold text-app-primary block truncate">
              QRIS Statis Maison Dango
            </span>
            <span className="text-[11px] text-app-muted font-mono block truncate mt-0.5">
              Merchant BCA / GoPay • Batas 15 mnt
            </span>
          </div>
        </div>

        {/* Aktivitas Pembayaran Terbaru */}
        <div className="space-y-2.5">
          <span className="text-[10px] font-mono font-semibold text-app-muted uppercase tracking-wider block">
            Pembayaran Terbaru
          </span>

          {orders.length === 0 ?
            <p className="py-4 text-center text-xs text-app-muted">
              Belum ada aktivitas pembayaran.
            </p>
          : orders.slice(0, 3).map((ord) => (
              <div
                key={ord.id}
                className="p-2.5 rounded-xl border border-gray-100 bg-gray-50/50 flex items-center justify-between gap-2.5 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-mono font-bold text-app-primary block truncate">
                    {ord.order_number}
                  </span>
                  <span className="text-[11px] text-app-secondary block truncate mt-0.5">
                    {ord.customer_name} •{" "}
                    <span className="font-mono font-medium">
                      {formatIDR(ord.total_amount)}
                    </span>
                  </span>
                </div>
                <StatusBadge
                  status={ord.payment_status}
                  type="payment"
                  size="sm"
                />
              </div>
            ))
          }
        </div>
      </section>

      {/* Kartu Menu Terlaris */}
      <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-gray-100 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 text-[#4A6B53] shrink-0" />
            <h4 className="text-xs font-mono font-bold text-app-primary uppercase tracking-wider truncate">
              Menu Terlaris
            </h4>
          </div>
          <span className="text-[10px] font-mono text-app-muted">
            Top {Math.min(products.length, 3)}
          </span>
        </div>

        {products.length === 0 ?
          <p className="py-4 text-center text-xs text-app-muted">
            Belum ada data menu.
          </p>
        : <div className="space-y-4">
            {products.slice(0, 3).map((prod, idx) => {
              const progress =
                idx === 0 ? 88
                : idx === 1 ? 65
                : 45;
              return (
                <div key={prod.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-app-primary flex items-center gap-2 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-md font-mono text-[11px] flex items-center justify-center font-bold shrink-0 ${
                          idx === 0 ?
                            "bg-[#4A6B53] text-white"
                          : "bg-gray-100 text-app-secondary"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="truncate">{prod.name}</span>
                    </span>
                    <span className="font-mono font-bold text-[#4A6B53] tabular-nums shrink-0">
                      {formatIDR(prod.price)}
                    </span>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-[#4A6B53] rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        }
      </section>

      {/* Kartu Status Stok */}
      <section className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-gray-100 mb-3.5">
          <div className="flex items-center gap-2 min-w-0">
            <Package className="w-4 h-4 text-[#4A6B53] shrink-0" />
            <h4 className="text-xs font-mono font-bold text-app-primary uppercase tracking-wider truncate">
              Stok Menu
            </h4>
          </div>

          <Link
            to="/seller/products"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4A6B53] hover:text-[#3B5743] shrink-0 transition-colors"
          >
            <span>Atur Stok</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {products.length === 0 ?
          <p className="py-4 text-center text-xs text-app-muted">
            Daftar produk masih kosong.
          </p>
        : <div className="space-y-2">
            {products.map((p) => {
              const isOut = p.stock <= 0;
              const isLow = p.stock > 0 && p.stock <= 10;

              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-2.5 text-xs px-3 py-2.5 rounded-xl bg-gray-50/70 border border-gray-100"
                >
                  <span className="font-medium text-app-primary truncate min-w-0 flex-1">
                    {p.name}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-bold tabular-nums shrink-0 ${
                      isOut ? "text-rose-600"
                      : isLow ? "text-amber-600"
                      : "text-app-primary"
                    }`}
                  >
                    {isOut ? "Habis" : `${p.stock} tusuk`}
                  </span>
                </div>
              );
            })}
          </div>
        }
      </section>
    </aside>
  );
};
