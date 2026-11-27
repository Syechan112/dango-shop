import React from "react";
import { Check, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { getProgress, getStepState, orderSteps } from "./trackingHelpers";
import { Order } from "../../types";

interface TrackingTimelineProps {
  order: Order;
}

export const TrackingTimeline: React.FC<TrackingTimelineProps> = ({
  order,
}) => {
  const progress = getProgress(order.order_status);
  const isCancelled =
    order.order_status === "cancelled" || order.order_status === "expired";

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08, duration: 0.35, ease: "easeOut" }}
      className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-tactile-sm"
    >
      {/* Header & Persentase */}
      <div className="flex items-center justify-between gap-3 mb-3.5">
        <div>
          <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-app-muted">
            Progres
          </p>
          <h2 className="mt-0.5 text-base sm:text-lg font-bold tracking-tight text-app-primary">
            Status Pesanan
          </h2>
        </div>

        <span className="font-mono text-xs font-bold tabular-nums px-2.5 py-1 rounded-full bg-[#4A6B53]/10 text-[#4A6B53]">
          {progress}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden mb-6">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="h-full rounded-full bg-[#4A6B53]"
        />
      </div>

      {isCancelled ?
        <div className="rounded-xl border border-rose-200/70 bg-rose-50/50 p-4">
          <div className="flex items-start gap-3.5">
            <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-full bg-rose-100/80 text-rose-600">
              <XCircle className="w-4 h-4" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-app-primary">
                {order.order_status === "expired" ?
                  "Pesanan Kedaluwarsa"
                : "Pesanan Dibatalkan"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-app-secondary">
                Pesanan ini tidak lagi diproses. Kamu bisa kembali ke katalog
                untuk membuat pesanan baru.
              </p>
            </div>
          </div>
        </div>
      : <div className="relative">
          {/* Garis penghubung vertikal */}
          <div className="absolute left-[17px] top-4 bottom-6 w-px bg-gray-200/80" />

          <div className="space-y-6">
            {orderSteps.map((step, index) => {
              const state = getStepState(order.order_status, step.status);
              const StepIcon = step.icon;

              return (
                <motion.div
                  key={step.status}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.06 }}
                  className="relative flex items-start gap-4"
                >
                  {/* Ikon Step */}
                  <div
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                      state === "done" ?
                        "bg-[#4A6B53] border-[#4A6B53] text-white"
                      : state === "current" ?
                        "bg-[#171717] border-[#171717] text-white ring-4 ring-[#171717]/10"
                      : "bg-gray-50 border-gray-200 text-gray-400"
                    }`}
                  >
                    {state === "done" ?
                      <Check className="w-4 h-4 stroke-[2.2]" />
                    : <StepIcon className="w-4 h-4" />}
                  </div>

                  {/* Teks Step */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-sm font-semibold ${
                          state === "pending" ? "text-app-muted" : (
                            "text-app-primary"
                          )
                        }`}
                      >
                        {step.title}
                      </h3>

                      {state === "current" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A6B53]/10 px-2 py-0.5 text-[10px] font-semibold text-[#4A6B53]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4A6B53] animate-pulse" />
                          Saat Ini
                        </span>
                      )}
                    </div>

                    <p className="mt-0.5 text-xs leading-relaxed text-app-secondary">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      }
    </motion.section>
  );
};
