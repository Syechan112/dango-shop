import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { formatIDR } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const { items, isCartOpen, setCartOpen, removeItem, updateQuantity, getSubtotal, clearCart } =
    useCartStore();
  const navigate = useNavigate();

  const subtotal = getSubtotal();

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full max-w-md bg-white h-full shadow-tactile-lg flex flex-col z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E5E5]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#4A6B53]" />
                <h2 className="text-base font-semibold text-app-primary">Your Order Cart</h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="p-1.5 rounded-lg text-app-muted hover:text-app-primary hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-5 divide-y divide-gray-100">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-app-muted py-12">
                  <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-3xl mb-3">
                    🍡
                  </div>
                  <p className="font-medium text-app-primary">Cart is empty</p>
                  <p className="text-xs text-app-secondary mt-1 max-w-xs">
                    Explore our authentic Kyoto dango and artisan matcha to start your order.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.product.id + (item.variant_note || '')} className="py-4 first:pt-0 last:pb-0 flex gap-3.5">
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover bg-gray-50 shrink-0 border border-gray-100"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <h4 className="text-xs sm:text-sm font-semibold text-app-primary line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeItem(item.product.id)}
                            className="text-app-muted hover:text-rose-600 transition-colors p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        {item.variant_note && (
                          <span className="text-[11px] text-app-secondary block mt-0.5">
                            Note: {item.variant_note}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-mono font-semibold text-app-primary">
                          {formatIDR(item.product.price * item.quantity)}
                        </span>

                        {/* Stepper with Anti-native tactile buttons */}
                        <div className="flex items-center border border-gray-200 rounded-lg p-0.5 bg-gray-50">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 rounded text-app-secondary hover:text-app-primary hover:bg-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-mono font-semibold text-app-primary">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 rounded text-app-secondary hover:text-app-primary hover:bg-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {items.length > 0 && (
              <div className="p-5 border-t border-[#E5E5E5] bg-gray-50/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-app-secondary">Subtotal Amount</span>
                  <span className="text-base font-bold font-mono text-app-primary">
                    {formatIDR(subtotal)}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="px-3 py-2.5 rounded-xl border border-gray-200 text-xs font-medium text-app-secondary hover:text-app-primary hover:bg-gray-100 transition-colors"
                  >
                    Clear
                  </button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckout}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-medium text-xs sm:text-sm transition-colors shadow-tactile-sm"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
