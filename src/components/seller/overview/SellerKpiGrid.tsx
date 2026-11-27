import React from "react";
import { Package, Clock, CheckCircle2, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Order } from "../../../types";

interface SellerKpiGridProps {
  products: { id: string; name: string }[];
  orders: Order[];
  metrics?: { completedOrdersCount?: number; totalCustomers?: number };
  activeKpiFilter: string;
  onFilterChange: (filter: string) => void;
}

export const SellerKpiGrid: React.FC<SellerKpiGridProps> = ({
  products,
  orders,
  metrics,
  activeKpiFilter,
  onFilterChange,
}) => {
  const pendingCount = orders.filter(
    (o) =>
      o.order_status === "pending_payment" ||
      o.order_status === "waiting_verification",
  ).length;

  const toggleFilter = (target: string) => {
    onFilterChange(activeKpiFilter === target ? "all" : target);
  };

  return (
    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <KpiCard
        label="Menu Aktif"
        value={`${products.length} Menu`}
        subtext="Tampil di katalog"
        icon={<Package className="w-4 h-4" />}
        accent="neutral"
        isActive={false}
        onClick={() => onFilterChange("all")}
      />

      <KpiCard
        label="Perlu Verifikasi"
        value={`${String(pendingCount).padStart(2, "0")} Pesanan`}
        subtext={
          activeKpiFilter === "pending" ?
            "Filter aktif • Klik reset"
          : "Klik untuk filter"
        }
        icon={<Clock className="w-4 h-4" />}
        accent="amber"
        isActive={activeKpiFilter === "pending"}
        onClick={() => toggleFilter("pending")}
      />

      <KpiCard
        label="Pesanan Selesai"
        value={`${String(metrics?.completedOrdersCount || 0).padStart(2, "0")} Pesanan`}
        subtext={
          activeKpiFilter === "completed" ?
            "Filter aktif • Klik reset"
          : "Berhasil disajikan"
        }
        icon={<CheckCircle2 className="w-4 h-4" />}
        accent="green"
        isActive={activeKpiFilter === "completed"}
        onClick={() => toggleFilter("completed")}
      />

      <KpiCard
        label="Total Pelanggan"
        value={`${metrics?.totalCustomers || 0} Tamu`}
        subtext="Pemesanan via QR"
        icon={<Users className="w-4 h-4" />}
        accent="neutral"
        isActive={false}
        onClick={() => onFilterChange("all")}
      />
    </div>
  );
};

interface KpiCardProps {
  label: string;
  value: string;
  subtext: string;
  icon: React.ReactNode;
  accent: "amber" | "green" | "neutral";
  isActive: boolean;
  onClick: () => void;
}

const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  subtext,
  icon,
  accent,
  isActive,
  onClick,
}) => {
  const cardStateStyles =
    isActive ?
      accent === "amber" ?
        "border-amber-500 ring-2 ring-amber-500/15"
      : "border-[#4A6B53] ring-2 ring-[#4A6B53]/15"
    : "border-gray-200/80 hover:border-gray-300";

  const valueColorStyles =
    accent === "amber" ? "text-amber-600"
    : accent === "green" ? "text-[#4A6B53]"
    : "text-app-primary";

  const iconBgStyles =
    isActive ?
      accent === "amber" ?
        "bg-amber-50 text-amber-600"
      : "bg-[#4A6B53]/10 text-[#4A6B53]"
    : "bg-gray-50 text-app-secondary";

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full text-left bg-white p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer shadow-tactile-sm flex flex-col justify-between min-w-0 ${cardStateStyles}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5 w-full">
        <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-app-secondary truncate">
          {label}
        </span>
        <span
          className={`p-1.5 rounded-lg shrink-0 transition-colors ${iconBgStyles}`}
        >
          {icon}
        </span>
      </div>

      <div>
        <div
          className={`text-lg sm:text-xl xl:text-2xl font-extrabold font-mono tabular-nums tracking-tight truncate ${valueColorStyles}`}
        >
          {value}
        </div>
        <span className="text-[11px] text-app-muted mt-1 block truncate">
          {subtext}
        </span>
      </div>
    </motion.button>
  );
};
