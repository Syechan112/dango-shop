import React from "react";
import { TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatIDR } from "../../../lib/utils";

export interface ChartPoint {
  label: string;
  amount: number;
  ordersCount: number;
  heightPercent: number;
}

interface SalesChartProps {
  chartData: ChartPoint[];
  periodTotalRevenue: number;
  hoveredChartPoint: ChartPoint | null;
  onHoverChange: (point: ChartPoint | null) => void;
  period?: "today" | "7days" | "30days";
  onPeriodChange?: (period: "today" | "7days" | "30days") => void;
}

const PERIOD_LABELS: Record<"today" | "7days" | "30days", string> = {
  today: "Hari Ini",
  "7days": "7 Hari",
  "30days": "30 Hari",
};

const DAY_LABELS_ID: Record<string, string> = {
  Mon: "Sen",
  Tue: "Sel",
  Wed: "Rab",
  Thu: "Kam",
  Fri: "Jum",
  Sat: "Sab",
  Sun: "Min",
};

const formatChartLabel = (label: string) => DAY_LABELS_ID[label] ?? label;

export const SalesChart: React.FC<SalesChartProps> = ({
  chartData,
  periodTotalRevenue,
  hoveredChartPoint,
  onHoverChange,
  period = "7days",
  onPeriodChange,
}) => (
  <section className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-tactile-sm">
    {/* Header & Pilihan Periode */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 pb-4 sm:pb-5 border-b border-gray-100">
      <div>
        <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-app-muted uppercase tracking-wider block">
          Tren Pendapatan
        </span>
        <h3 className="mt-0.5 text-base sm:text-lg font-bold tracking-tight text-app-primary">
          Analitik Penjualan
        </h3>
      </div>

      <div className="grid grid-cols-3 sm:flex items-center gap-1 p-1 bg-gray-100/90 rounded-xl text-xs font-semibold w-full sm:w-auto">
        {(["today", "7days", "30days"] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPeriodChange?.(p)}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer text-center ${
              period === p ?
                "bg-white text-app-primary shadow-tactile-sm"
              : "text-app-secondary hover:text-app-primary"
            }`}
          >
            {PERIOD_LABELS[p]}
          </button>
        ))}
      </div>
    </div>

    {/* Konten Utama */}
    <div className="pt-5 sm:pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
      {/* Ringkasan Pendapatan */}
      <div className="lg:col-span-4 space-y-2.5">
        <span className="text-xs text-app-muted block">
          Pendapatan Terverifikasi
        </span>
        <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums tracking-tight text-app-primary">
          {formatIDR(periodTotalRevenue)}
        </div>

        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4A6B53] bg-[#4A6B53]/10 px-2.5 py-1 rounded-full">
          <TrendingUp className="w-3.5 h-3.5 shrink-0" />
          <span>+22,5% dibanding periode lalu</span>
        </div>

        <p className="text-xs text-app-secondary leading-relaxed pt-1">
          Hanya menghitung transaksi QRIS yang sudah terverifikasi. Ketuk atau
          arahkan kursor ke batang grafik untuk rincian.
        </p>
      </div>

      {/* Area Grafik Batang */}
      <div className="lg:col-span-8 flex flex-col justify-end min-w-0">
        <div className="h-8 mb-3 flex items-center justify-center sm:justify-end">
          <AnimatePresence mode="wait">
            {hoveredChartPoint ?
              <motion.div
                key={hoveredChartPoint.label}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171717] text-white text-[11px] font-mono tabular-nums shadow-tactile-sm max-w-full truncate"
              >
                <span className="text-gray-300">
                  {formatChartLabel(hoveredChartPoint.label)}
                </span>
                <span className="text-gray-600">•</span>
                <strong className="text-[#E9D8A6]">
                  {formatIDR(hoveredChartPoint.amount)}
                </strong>
                <span className="text-gray-400 text-[10px]">
                  ({hoveredChartPoint.ordersCount} pesanan)
                </span>
              </motion.div>
            : <span className="text-[11px] text-app-muted">
                Ketuk batang grafik untuk melihat detail
              </span>
            }
          </AnimatePresence>
        </div>

        <div className="relative h-44 pt-2 flex flex-col justify-end">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-2 bottom-6 flex flex-col justify-between pointer-events-none"
          >
            <div className="border-b border-dashed border-gray-100 w-full" />
            <div className="border-b border-dashed border-gray-100 w-full" />
            <div className="border-b border-gray-200/80 w-full" />
          </div>

          <div className="relative z-10 flex items-end gap-1.5 sm:gap-3 h-full">
            {chartData.map((point) => {
              const isSelected = hoveredChartPoint?.label === point.label;
              const safeHeight = Math.max(point.heightPercent, 4);
              const displayLabel = formatChartLabel(point.label);

              return (
                <button
                  key={point.label}
                  type="button"
                  onMouseEnter={() => onHoverChange(point)}
                  onMouseLeave={() => onHoverChange(null)}
                  onClick={() => onHoverChange(isSelected ? null : point)}
                  aria-label={`${displayLabel}: ${formatIDR(point.amount)}, ${point.ordersCount} pesanan`}
                  className="flex-1 min-w-0 h-full flex flex-col items-center justify-end gap-2 cursor-pointer group focus:outline-none"
                >
                  <div className="w-full flex-1 flex items-end justify-center">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${safeHeight}%` }}
                      transition={{
                        type: "spring",
                        damping: 22,
                        stiffness: 240,
                      }}
                      className={`w-full max-w-[38px] min-h-[6px] rounded-t-lg transition-colors duration-200 ${
                        isSelected ?
                          "bg-[#4A6B53] ring-2 ring-[#4A6B53]/20"
                        : "bg-[#4A6B53]/25 group-hover:bg-[#4A6B53]/80"
                      }`}
                    />
                  </div>

                  <span
                    className={`text-[10px] sm:text-[11px] font-mono truncate max-w-full transition-colors ${
                      isSelected ?
                        "font-bold text-[#4A6B53]"
                      : "font-medium text-app-secondary group-hover:text-app-primary"
                    }`}
                  >
                    {displayLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
);
