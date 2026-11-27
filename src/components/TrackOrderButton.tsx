import React from "react";
import { ReceiptText, X } from "lucide-react";
import { motion } from "framer-motion";

interface TrackOrderButtonProps {
  tokenCount: number;
  isOpen?: boolean;
  onClick: () => void;
}

export const TrackOrderButton: React.FC<TrackOrderButtonProps> = ({
  tokenCount,
  isOpen = false,
  onClick,
}) => {
  const hasOrders = tokenCount > 0;

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      aria-expanded={isOpen}
      aria-label="Track your orders"
      className={`relative w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
        isOpen ? "bg-[#4A6B53] border-[#4A6B53] text-white shadow-xs"
        : hasOrders ?
          "bg-white border-gray-200 text-app-primary hover:border-[#4A6B53]/50 hover:bg-gray-50 shadow-tactile-sm"
        : "bg-gray-100 border-transparent text-app-secondary hover:bg-gray-200/80 hover:text-app-primary"
      }`}
    >
      {isOpen ?
        <X className="w-4 h-4" />
      : <ReceiptText
          className={`w-4 h-4 ${hasOrders ? "text-[#4A6B53]" : "text-current"}`}
        />
      }

      {/* Badge jumlah pesanan di sudut kanan atas */}
      {hasOrders && !isOpen && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F77F00] text-white text-[10px] font-bold font-mono tabular-nums flex items-center justify-center ring-2 ring-white leading-none">
          {tokenCount}
        </span>
      )}
    </motion.button>
  );
};
