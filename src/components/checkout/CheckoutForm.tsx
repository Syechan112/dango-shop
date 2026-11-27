import React from 'react';
import { FileText, Phone, ShieldCheck, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface CheckoutFormProps {
  customerName: string;
  customerPhone: string;
  orderNotes: string;
  error: string;
  isSubmitting: boolean;
  subtotal: number;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onSubmit: (event: React.FormEvent) => void;
  formatCurrency: (amount: number) => string;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({
  customerName,
  customerPhone,
  orderNotes,
  error,
  isSubmitting,
  subtotal,
  onNameChange,
  onPhoneChange,
  onNotesChange,
  onSubmit,
  formatCurrency,
}) => (
  <div className="md:col-span-3 bg-white rounded-2xl border border-gray-200/80 p-6 shadow-tactile-sm">
    <h1 className="text-lg font-bold text-app-primary mb-1">Guest Checkout</h1>
    <p className="text-xs text-app-secondary mb-6">
      No account required. Please provide your name for the order receipt.
    </p>

    {error && (
      <div className="p-3 mb-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
        {error}
      </div>
    )}

    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-1.5">
          Customer Name <span className="text-rose-500">*</span>
        </span>
        <span className="relative block">
          <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
          <input
            type="text"
            required
            value={customerName}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="e.g. Sean Pratama"
            className="w-full pl-9 pr-3.5 py-2.5 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
          />
        </span>
      </label>

      <label className="block">
        <span className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-1.5">
          Phone Number (Optional for WhatsApp updates)
        </span>
        <span className="relative block">
          <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
          <input
            type="tel"
            value={customerPhone}
            onChange={(event) => onPhoneChange(event.target.value)}
            placeholder="e.g. 081234567890"
            className="w-full pl-9 pr-3.5 py-2.5 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
          />
        </span>
      </label>

      <label className="block">
        <span className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-1.5">
          Order Notes (Optional)
        </span>
        <span className="relative block">
          <FileText className="w-4 h-4 absolute left-3 top-3 text-app-muted" />
          <textarea
            rows={2}
            value={orderNotes}
            onChange={(event) => onNotesChange(event.target.value)}
            placeholder="e.g. Less sugar, extra napkins..."
            className="w-full pl-9 pr-3.5 py-2.5 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
          />
        </span>
      </label>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs text-app-secondary mb-4">
          <ShieldCheck className="w-4 h-4 text-[#4A6B53] shrink-0" />
          <span>Payment will be completed via Physical Merchant QRIS at store counter.</span>
        </div>

        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          disabled={isSubmitting}
          className="w-full py-3 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold text-xs sm:text-sm transition-colors shadow-tactile-sm disabled:opacity-50"
        >
          {isSubmitting ? 'Submitting Order...' : `Confirm & Proceed to Payment (${formatCurrency(subtotal)})`}
        </motion.button>
      </div>
    </form>
  </div>
);
