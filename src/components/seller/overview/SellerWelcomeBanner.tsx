import React from "react";
import { RefreshCw, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface SellerWelcomeBannerProps {
  pendingCount: number;
  isRefreshing: boolean;
  onRefresh: () => void;
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) return "Selamat Pagi";
  if (hour >= 11 && hour < 15) return "Selamat Siang";
  if (hour >= 15 && hour < 18) return "Selamat Sore";
  return "Selamat Malam";
}

export const SellerWelcomeBanner: React.FC<SellerWelcomeBannerProps> = ({
  pendingCount,
  isRefreshing,
  onRefresh,
}) => {
  const greeting = getTimeGreeting();

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-tactile-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5"
    >
      {/* Kiri: Status Gerai & Sapaan */}
      <div className="space-y-1.5 min-w-0">
        <div className="inline-flex items-center gap-2">
        </div>

        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-app-primary">
          {greeting}, Sean!
        </h2>

        {pendingCount > 0 ?
          <p className="text-xs sm:text-sm text-app-secondary max-w-2xl leading-relaxed">
            Ada{" "}
            <span className="font-semibold text-amber-600">
              {pendingCount} pesanan
            </span>{" "}
            yang menunggu verifikasi pembayaran QRIS. Klik transaksi di bawah
            untuk konfirmasi.
          </p>
        : <p className="text-xs sm:text-sm text-app-secondary max-w-2xl leading-relaxed">
            Semua pembayaran QRIS sudah terverifikasi. Pantau ringkasan
            penjualan dan antrean dapur hari ini.
          </p>
        }
      </div>

      {/* Kanan: Tombol Aksi */}
      <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full lg:w-auto shrink-0">
        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Perbarui data langsung"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200/90 bg-white hover:bg-gray-50 active:scale-[0.98] disabled:opacity-50 text-xs font-semibold text-app-primary transition-all cursor-pointer"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 text-app-secondary ${
              isRefreshing ? "animate-spin text-[#4A6B53]" : ""
            }`}
          />
          <span>{isRefreshing ? "Memuat..." : "Perbarui"}</span>
        </button>

        <Link
          to="/seller/orders"
          className="group inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] active:scale-[0.98] text-white text-xs font-semibold shadow-tactile-sm transition-all"
        >
          <span>Kelola Pesanan</span>
          {pendingCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] font-mono font-bold tabular-nums leading-none">
              {pendingCount}
            </span>
          )}
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </motion.section>
  );
};
