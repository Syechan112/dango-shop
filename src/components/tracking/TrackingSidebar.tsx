import React from "react";
import {
  ArrowRight,
  Clock3,
  Loader2,
  Receipt,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Order } from "../../types";
import { formatIDR } from "../../lib/utils";
import { StatusBadge } from "../StatusBadge";

interface Props {
  order: Order;
  totalItems: number;
  isReceiptAccessible: boolean;
  isReordering: boolean;
  onOrderAgain: () => void;
}

export const TrackingSidebar: React.FC<Props> = ({
  order,
  totalItems,
  isReceiptAccessible,
  isReordering,
  onOrderAgain,
}) => (
  <motion.section
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.12, duration: 0.35, ease: "easeOut" }}
    className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-tactile-sm"
  >
    {/* Header */}
    <div className="flex items-center justify-between gap-2 pb-4 border-b border-gray-100">
      <div className="flex items-center gap-2">
        <Receipt className="w-4 h-4 text-[#4A6B53]" />
        <h2 className="text-sm font-bold tracking-tight text-app-primary">
          Ringkasan Pesanan
        </h2>
      </div>
      <StatusBadge status={order.payment_status} type="payment" size="sm" />
    </div>

    {/* Detail Meta */}
    <div className="space-y-3 py-4 border-b border-dashed border-gray-200 text-xs">
      <div className="flex justify-between gap-4">
        <span className="text-app-muted">Pemesan</span>
        <span className="font-semibold text-app-primary text-right truncate">
          {order.customer_name}
        </span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-app-muted">Nomor Pesanan</span>
        <span className="font-mono font-semibold text-app-primary text-right">
          {order.order_number}
        </span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-app-muted">Jumlah</span>
        <span className="font-semibold text-app-primary">
          {totalItems} item
        </span>
      </div>
    </div>

    {/* Total Pembayaran */}
    <div className="flex items-baseline justify-between pt-4">
      <div>
        <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-app-muted">
          Total Pembayaran
        </p>
        <p className="mt-1 font-mono text-xl sm:text-2xl font-bold tracking-tight text-app-primary tabular-nums">
          {formatIDR(order.total_amount)}
        </p>
      </div>
      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4A6B53]">
        IDR
      </span>
    </div>

    {/* Tombol Aksi */}
    <div className="mt-6 space-y-2.5">
      {isReceiptAccessible ?
        <Link
          to={`/order/receipt/${order.tracking_token}`}
          className="group flex w-full items-center justify-between rounded-xl bg-[#4A6B53] hover:bg-[#3B5743] px-4 py-3 text-white transition-colors shadow-tactile-sm"
        >
          <span className="flex items-center gap-2.5">
            <Receipt className="w-4 h-4 shrink-0" />
            <span className="text-xs font-semibold">Lihat Struk Digital</span>
          </span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      : <div className="rounded-xl border border-gray-200/80 bg-gray-50/80 p-3.5">
          <div className="flex items-start gap-2.5">
            <Clock3 className="w-4 h-4 shrink-0 text-app-muted mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-app-primary">
                Struk Belum Tersedia
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-app-secondary">
                Tersedia otomatis setelah pembayaran terverifikasi.
              </p>
            </div>
          </div>
        </div>
      }

      <button
        type="button"
        onClick={onOrderAgain}
        disabled={isReordering || !order.items?.length}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 active:scale-[0.99] px-4 py-3 text-xs font-semibold text-app-primary disabled:opacity-50 transition-all cursor-pointer"
      >
        {isReordering ?
          <Loader2 className="w-4 h-4 animate-spin text-[#4A6B53]" />
        : <RefreshCw className="w-3.5 h-3.5 text-app-secondary" />}
        <span>
          {isReordering ? "Menambahkan ke keranjang..." : "Pesan Lagi"}
        </span>
      </button>
    </div>

    {/* Info Auto-Sync & Link Kembali */}
    <div className="mt-5 pt-4 border-t border-gray-100 space-y-4">
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 shrink-0 text-[#4A6B53] mt-0.5" />
        <p className="text-[11px] leading-relaxed text-app-muted">
          Status pesanan diperbarui secara otomatis saat gerai memproses
          pesananmu.
        </p>
      </div>

      <Link
        to="/"
        className="group flex items-center justify-between pt-3 border-t border-gray-100 text-xs font-semibold text-app-secondary hover:text-[#4A6B53] transition-colors"
      >
        <span>Tambah Pesanan Lain</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  </motion.section>
);
