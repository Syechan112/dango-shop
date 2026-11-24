import React from 'react';
import { Store } from '../types';
import { ShoppingBag, Store as StoreIcon, ShieldCheck } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface NavbarProps {
  store: Store;
}

export const Navbar: React.FC<NavbarProps> = ({ store }) => {
  const totalCount = useCartStore((state) => state.getTotalCount());
  const setCartOpen = useCartStore((state) => state.setCartOpen);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E5E5E5]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand / Store Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-gray-100 border border-gray-200/80 shadow-tactile-sm flex items-center justify-center text-xl shrink-0">
            {store.logo_url ? (
              <img src={store.logo_url} alt={store.name} className="w-full h-full object-cover" />
            ) : (
              '🍡'
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm sm:text-base text-app-primary tracking-tight group-hover:text-[#4A6B53] transition-colors">
                {store.name}
              </span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open
              </span>
            </div>
            <span className="text-[11px] text-app-secondary hidden sm:block">
              Fresh Artisanal Dango & Kyoto Matcha
            </span>
          </div>
        </Link>

        {/* Right Nav Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/seller/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-app-secondary hover:text-app-primary rounded-lg hover:bg-gray-100 transition-colors"
          >
            <StoreIcon className="w-3.5 h-3.5" />
            <span>Seller Portal</span>
          </Link>

          {/* Floating Cart Stepper Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#171717] text-white hover:bg-[#4A6B53] transition-colors shadow-tactile-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs font-medium hidden xs:inline">Cart</span>
            {totalCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-1.5 py-0.2 rounded-full text-[11px] font-bold bg-[#F77F00] text-white font-mono"
              >
                {totalCount}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
};
