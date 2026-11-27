import React from "react";
import { UtensilsCrossed } from "lucide-react";
import { motion } from "framer-motion";
import { OrderItem } from "../../types";
import { formatIDR } from "../../lib/utils";

interface TrackingItemListProps {
  items: OrderItem[];
}

export const TrackingItemList: React.FC<TrackingItemListProps> = ({
  items,
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.14, duration: 0.35, ease: "easeOut" }}
      className="bg-white rounded-2xl border border-gray-200/80 p-5 sm:p-6 shadow-tactile-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div>
          <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-app-muted">
            Pilihanmu
          </p>
          <h2 className="mt-0.5 text-base sm:text-lg font-bold tracking-tight text-app-primary">
            Detail Pesanan
          </h2>
        </div>

        <span className="font-mono text-xs font-medium text-app-secondary px-2.5 py-1 rounded-full bg-gray-100/80">
          {items.length} menu
        </span>
      </div>

      {/* Daftar Item */}
      <div className="divide-y divide-gray-100">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 + index * 0.04 }}
            className="flex items-center gap-3.5 py-4 first:pt-4 last:pb-1"
          >
            {/* Thumbnail Produk */}
            <div className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100 border border-gray-200/60">
              {item.image_url ?
                <img
                  src={item.image_url}
                  alt={item.product_name}
                  className="h-full w-full object-cover"
                />
              : <div className="flex h-full w-full items-center justify-center text-app-muted">
                  <UtensilsCrossed className="w-5 h-5" />
                </div>
              }
            </div>

            {/* Info Produk */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-app-primary truncate">
                {item.product_name}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-app-secondary">
                {item.quantity} × {formatIDR(item.unit_price)}
              </p>
              {item.variant_note && (
                <p className="mt-1 text-[11px] text-app-muted truncate">
                  Catatan: {item.variant_note}
                </p>
              )}
            </div>

            {/* Subtotal */}
            <div className="text-right shrink-0">
              <p className="font-mono text-sm font-bold text-app-primary tabular-nums">
                {formatIDR(item.subtotal)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
