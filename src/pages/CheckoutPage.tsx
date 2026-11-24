import React, { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { api } from '../lib/api';
import { formatIDR } from '../lib/utils';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, ShoppingBag, User, Phone, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export const CheckoutPage: React.FC = () => {
  const { items, getSubtotal, clearCart } = useCartStore();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const subtotal = getSubtotal();

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setError('Please enter your customer name.');
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty. Please add products first.');
      return;
    }

    try {
      setIsSubmitting(true);
      setError('');

      const order = await api.createOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim() || undefined,
        orderNotes: orderNotes.trim() || undefined,
        items: items.map((it) => ({
          product: it.product,
          quantity: it.quantity,
          variantNote: it.variant_note,
        })),
      });

      // Clear guest cart after order creation
      clearCart();

      // Navigate to payment instruction page with secure token
      navigate(`/order/payment/${order.tracking_token}`);
    } catch (err: any) {
      setError(err?.message || 'Failed to submit order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center max-w-md w-full shadow-tactile-sm">
          <div className="text-4xl mb-3">🍡</div>
          <h2 className="text-lg font-bold text-app-primary">No Items in Cart</h2>
          <p className="text-xs text-app-secondary mt-1 mb-6">
            Please add items from the catalog before proceeding to checkout.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Catalog</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Top Navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-app-secondary hover:text-app-primary mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Checkout Form */}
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

            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-1.5">
                  Customer Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Sean Pratama"
                    className="w-full pl-9 pr-3.5 py-2.5 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-1.5">
                  Phone Number (Optional for WhatsApp updates)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 081234567890"
                    className="w-full pl-9 pr-3.5 py-2.5 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-1.5">
                  Order Notes (Optional)
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 absolute left-3 top-3 text-app-muted" />
                  <textarea
                    rows={2}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="e.g. Less sugar, extra napkins..."
                    className="w-full pl-9 pr-3.5 py-2.5 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
                  />
                </div>
              </div>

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
                  {isSubmitting ? 'Submitting Order...' : `Confirm & Proceed to Payment (${formatIDR(subtotal)})`}
                </motion.button>
              </div>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <ShoppingBag className="w-4 h-4 text-[#4A6B53]" />
                <h3 className="text-xs font-bold text-app-primary uppercase tracking-wider">
                  Order Summary ({items.length} items)
                </h3>
              </div>

              <div className="space-y-3 divide-y divide-gray-50">
                {items.map((it) => (
                  <div key={it.product.id} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-app-primary block">{it.product.name}</span>
                      <span className="text-app-muted">Qty: {it.quantity}</span>
                      {it.variant_note && (
                        <span className="text-[10px] text-app-secondary block">({it.variant_note})</span>
                      )}
                    </div>
                    <span className="font-mono font-semibold text-app-primary">
                      {formatIDR(it.product.price * it.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-app-secondary">Grand Total</span>
                <span className="text-base font-bold font-mono text-app-primary">
                  {formatIDR(subtotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
