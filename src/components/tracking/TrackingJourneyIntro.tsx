import React from "react";
import { RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { StatusBadge } from "../StatusBadge";
import { Order } from "../../types";
import { formatIDR } from "../../lib/utils";

interface TrackingJourneyIntroProps {
  order: Order;
  progress: number;
  totalItems: number;
  isRefreshing: boolean;
  onRefresh: () => void;
}

export const TrackingJourneyIntro: React.FC<TrackingJourneyIntroProps> = ({
  order,
  totalItems,
  isRefreshing,
  onRefresh,
}) => (
  <motion.section
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="pt-4 sm:pt-6"
  >
    {/* Baris Atas: Status & Perbarui */}
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-2.5">
        <StatusBadge status={order.order_status} />
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        aria-label="Perbarui status pesanan"
        title="Perbarui status"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white border border-gray-200/80 text-[11px] font-medium text-app-secondary hover:text-app-primary active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
      >
        <RefreshCw
          className={`w-3 h-3 ${isRefreshing ? "animate-spin text-[#4A6B53]" : ""}`}
        />
        <span>Perbarui</span>
      </button>
    </div>

    {/* Headline & Subteks Ringkas */}
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-app-primary">
        Pesananmu sedang kami siapkan.
      </h1>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-app-secondary">
        <span className="font-mono font-semibold text-app-primary">
          {order.order_number}
        </span>
        <span className="text-gray-300">•</span>
        <span>{order.customer_name}</span>
        <span className="text-gray-300">•</span>
        <span>{totalItems} item</span>
        <span className="text-gray-300">•</span>
        <span className="font-mono font-semibold text-[#4A6B53]">
          {formatIDR(order.total_amount)}
        </span>
      </div>
    </div>
  </motion.section>
);
