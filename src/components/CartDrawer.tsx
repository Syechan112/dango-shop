import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import { useNavigate } from "react-router-dom";
import { CartItemsList } from "./cart/CartItemsList";
import { CartFooter } from "./cart/CartFooter";

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    setCartOpen,
    removeItem,
    updateQuantity,
    getSubtotal,
    clearCart,
  } = useCartStore();

  const navigate = useNavigate();
  const subtotal = getSubtotal();

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const handleCheckout = () => {
    setCartOpen(false);
    navigate("/checkout");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/30"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "tween",
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl"
          >
            <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-neutral-100 px-5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <h2 className="text-[15px] font-semibold tracking-tight text-neutral-900">
                  Your cart
                </h2>

                <span className="text-sm text-neutral-400">({totalItems})</span>
              </div>

              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center text-neutral-500 transition-colors hover:text-neutral-900"
              >
                <X size={19} strokeWidth={1.6} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 sm:px-6">
              {items.length > 0 ?
                <div className="py-2">
                  <CartItemsList
                    items={items}
                    onRemove={removeItem}
                    onUpdateQuantity={updateQuantity}
                  />
                </div>
              : <div className="flex h-full min-h-[400px] flex-col items-center justify-center px-6 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-50"
                  >
                    <ShoppingBag
                      size={30}
                      strokeWidth={1.3}
                      className="text-neutral-400"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                  >
                    <h3 className="mt-6 text-base font-semibold tracking-tight text-neutral-900">
                      Your cart is empty
                    </h3>

                    <p className="mx-auto mt-2 max-w-[230px] text-sm leading-6 text-neutral-500">
                      Looks like you haven't added anything yet. Find something
                      you'll love.
                    </p>

                    <button
                      type="button"
                      onClick={() => setCartOpen(false)}
                      className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-neutral-900 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
                    >
                      Continue shopping
                      <ArrowRight size={15} strokeWidth={1.8} />
                    </button>
                  </motion.div>
                </div>
              }
            </div>

            {items.length > 0 && (
              <footer className="shrink-0 border-t border-neutral-100 bg-white px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
                <CartFooter
                  subtotal={subtotal}
                  onClear={clearCart}
                  onCheckout={handleCheckout}
                />
              </footer>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
