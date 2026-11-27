import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatIDR } from "../../lib/utils";

interface CartFooterProps {
  subtotal: number;
  onClear: () => void;
  onCheckout: () => void;
}

export const CartFooter: React.FC<CartFooterProps> = ({
  subtotal,
  onClear,
  onCheckout,
}) => (
  <div className="border-t border-[#E5E5E5] bg-white px-5 py-5">
    <div className="mb-5 flex items-center justify-between">
      <span className="text-sm text-app-secondary">Subtotal</span>

      <span className="text-lg font-semibold tabular-nums text-app-primary">
        {formatIDR(subtotal)}
      </span>
    </div>

    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onClear}
        className="px-3 py-3 text-xs font-medium text-app-muted transition-colors hover:text-red-500"
      >
        Clear cart
      </button>

      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        onClick={onCheckout}
        className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#171717] px-4 text-sm font-medium text-white transition-colors hover:bg-[#333333]"
      >
        <span>Checkout</span>
        <ArrowRight size={16} strokeWidth={1.8} />
      </motion.button>
    </div>
  </div>
);
