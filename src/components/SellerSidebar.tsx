import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Layers,
  BarChart3,
  Store,
  LogOut,
  ExternalLink,
  X,
} from 'lucide-react';
import { api } from '../lib/api';
import { cn } from '../lib/utils';
import { useSellerUiStore } from '../store/useSellerUiStore';

const NAV_ITEMS = [
  { label: 'Overview', to: '/seller/dashboard', icon: LayoutDashboard },
  { label: 'Orders', to: '/seller/orders', icon: ShoppingBag },
  { label: 'Products', to: '/seller/products', icon: Package },
  { label: 'Categories', to: '/seller/categories', icon: Layers },
  { label: 'Reports', to: '/seller/reports', icon: BarChart3 },
  { label: 'Store Settings', to: '/seller/settings/store', icon: Store },
];

export const SellerSidebar: React.FC = () => {
  const navigate = useNavigate();
  const { isSidebarOpen, closeSidebar } = useSellerUiStore();

  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSidebar();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isSidebarOpen, closeSidebar]);

  const handleLogout = () => {
    closeSidebar();
    api.logoutSeller();
    navigate('/seller/login');
  };

  const renderSidebarContent = (isMobile = false) => (
    <>
      <div className="flex-1 overflow-y-auto">
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-xl shrink-0">🍡</span>
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-app-muted block">
                Seller Hub
              </span>
              <span className="text-xs font-bold text-app-primary line-clamp-1">
                Maison Dango
              </span>
            </div>
          </div>

          {isMobile && (
            <button
              type="button"
              onClick={closeSidebar}
              aria-label="Close navigation menu"
              className="p-2 -mr-2 rounded-lg text-app-muted hover:text-app-primary hover:bg-gray-200/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation list */}
        <div className="p-3">
          <span className="px-3 text-[11px] font-semibold text-app-muted uppercase tracking-wider block mb-2">
            Main Menu
          </span>
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={isMobile ? closeSidebar : undefined}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 px-3 py-2.5 lg:py-2 rounded-lg text-xs font-medium transition-colors',
                    isActive
                      ? 'bg-gray-200/70 text-app-primary font-semibold'
                      : 'text-app-secondary hover:text-app-primary hover:bg-gray-100'
                  )
                }
              >
                <item.icon className="w-4 h-4 text-app-secondary shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom Area */}
      <div className="p-3 border-t border-[#E5E5E5] space-y-1 shrink-0">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          onClick={isMobile ? closeSidebar : undefined}
          className="flex items-center justify-between px-3 py-2.5 lg:py-2 rounded-lg text-xs font-medium text-app-secondary hover:text-app-primary hover:bg-gray-100 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Store className="w-4 h-4 text-app-muted shrink-0" />
            <span>Open Catalog</span>
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-app-muted shrink-0" />
        </a>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2.5 lg:py-2 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:flex w-60 bg-[#F7F7F8] border-r border-[#E5E5E5] flex-col justify-between shrink-0 h-screen sticky top-0">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeSidebar}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative z-10 w-64 max-w-[80vw] bg-[#F7F7F8] border-r border-[#E5E5E5] flex flex-col justify-between h-full shadow-tactile-lg"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
