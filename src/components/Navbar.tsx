import React, { useState, useEffect } from "react";
import { Store } from "../types";
import { ShoppingBag, ReceiptText } from "lucide-react";
import { useCartStore } from "../store/useCartStore";
import { formatIDR } from "../lib/utils";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const GUEST_TOKENS_KEY = "dango_guest_order_tokens";

function getSavedTokens(): string[] {
  try {
    const raw = localStorage.getItem(GUEST_TOKENS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

interface NavbarProps {
  store: Store;
}

export const Navbar: React.FC<NavbarProps> = ({ store }) => {
  const navigate = useNavigate();
  const [tokenCount, setTokenCount] = useState<number>(
    () => getSavedTokens().length,
  );

  useEffect(() => {
    const syncTokens = () => setTokenCount(getSavedTokens().length);
    window.addEventListener("storage", syncTokens);
    window.addEventListener("focus", syncTokens);
    return () => {
      window.removeEventListener("storage", syncTokens);
      window.removeEventListener("focus", syncTokens);
    };
  }, []);

  const handleTrackClick = () => {
    const tokens = getSavedTokens();

    if (tokens.length === 1) {
      navigate(`/order/track/${tokens[0]}`);
      return;
    }

    navigate("/track");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:pt-5">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-neutral-200/80 bg-white/95 px-2.5 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl sm:px-3">
        {/* Brand */}
        <Link to="/" className="flex min-w-0 items-center gap-2.5 pl-0.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-100">
            {store.logo_url ?
              <img
                src={store.logo_url}
                alt={store.name}
                className="h-full w-full object-cover"
              />
            : <span className="text-xl">🍡</span>}
          </div>

          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-neutral-900 sm:text-base">
              {store.name}
            </span>

            <span className="hidden text-[10px] text-neutral-500 sm:block">
              Fresh Artisanal Dango & Kyoto Matcha
            </span>
          </div>
        </Link>

        {/* Track Order: Tombol Lingkaran Tunggal */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={handleTrackClick}
          aria-label="Track Order"
          title="Track Order"
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-[#4A6B53] cursor-pointer"
        >
          <ReceiptText size={17} strokeWidth={1.9} />

          {tokenCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-[#4A6B53] px-1 text-[9px] font-bold tabular-nums text-white leading-none">
              {tokenCount}
            </span>
          )}
        </motion.button>
      </div>
    </header>
  );
};

// Floating Cart Button

interface FloatingCartButtonProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const FloatingCartButton: React.FC<FloatingCartButtonProps> = ({
  onClose,
}) => {
  const totalCount = useCartStore((state) => state.getTotalCount());
  const subtotal = useCartStore((state) => state.getSubtotal());
  const setCartOpen = useCartStore((state) => state.setCartOpen);

  if (totalCount <= 0) return null;

  const openCart = () => {
    setCartOpen(true);
    onClose?.();
  };

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 30, opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed bottom-5 right-4 z-50 flex items-center gap-2 sm:bottom-7 sm:right-7"
    >
      {/* Cart Summary */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={openCart}
        className="flex h-12 items-center gap-3 rounded-full border border-neutral-200/70 bg-white/95 px-4 text-neutral-900 shadow-[0_4px_20px_rgba(0,0,0,0.10)] backdrop-blur-xl transition-colors hover:bg-white cursor-pointer"
      >
        <span className="text-xs font-medium">
          {totalCount} {totalCount === 1 ? "item" : "items"}
        </span>

        <span className="h-4 w-px bg-neutral-200" />

        <span className="text-xs font-semibold tabular-nums">
          {formatIDR(subtotal)}
        </span>
      </motion.button>

      {/* Cart Button */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.94 }}
        onClick={openCart}
        aria-label="Open shopping cart"
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900 text-white shadow-[0_4px_20px_rgba(0,0,0,0.18)] transition-colors hover:bg-[#4A6B53] cursor-pointer"
      >
        <ShoppingBag size={20} strokeWidth={1.8} />

        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#4A6B53] px-1 text-[9px] font-semibold text-white">
          {totalCount}
        </span>
      </motion.button>
    </motion.div>
  );
};
