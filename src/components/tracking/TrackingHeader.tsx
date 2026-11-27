import React from "react";
import { ArrowLeft, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface Props {
  showPaymentButton?: boolean;
  paymentToken?: string;
}

export const TrackingHeader: React.FC<Props> = ({ showPaymentButton, paymentToken }) => (
  <motion.header
    initial={{ opacity: 0, y: -6 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
    className="flex items-center justify-between"
  >
    <Link
      to="/"
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-app-secondary hover:text-app-primary hover:border-gray-300 active:scale-95 transition-all shadow-xs"
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      <span>Back to Catalog</span>
    </Link>

    {showPaymentButton && paymentToken && (
      <Link
        to={`/order/payment/${paymentToken}`}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#4A6B53] active:scale-95 transition-all shadow-xs"
      >
        <CreditCard className="w-3.5 h-3.5" />
        <span>Ke Pembayaran</span>
      </Link>
    )}
  </motion.header>
);
