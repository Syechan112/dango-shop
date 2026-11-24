import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Layers,
  BarChart3,
  Store,
  QrCode,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { api } from '../lib/api';
import { cn } from '../lib/utils';

export const SellerSidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    api.logoutSeller();
    navigate('/seller/login');
  };

  const navItems = [
    { label: 'Overview', to: '/seller/dashboard', icon: LayoutDashboard },
    { label: 'Orders', to: '/seller/orders', icon: ShoppingBag },
    { label: 'Products', to: '/seller/products', icon: Package },
    { label: 'Categories', to: '/seller/categories', icon: Layers },
    { label: 'Reports', to: '/seller/reports', icon: BarChart3 },
    { label: 'Store Settings', to: '/seller/settings/store', icon: Store },
    { label: 'Payment & QRIS', to: '/seller/settings/payment', icon: QrCode },
  ];

  return (
    <aside className="w-60 bg-[#F7F7F8] border-r border-[#E5E5E5] flex flex-col justify-between shrink-0 h-screen sticky top-0">
      <div>
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🍡</span>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-app-muted block">
                Seller Hub
              </span>
              <span className="text-xs font-bold text-app-primary line-clamp-1">
                Maison Dango
              </span>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <div className="p-3">
          <span className="px-3 text-[11px] font-semibold text-app-muted uppercase tracking-wider block mb-2">
            Main Menu
          </span>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors',
                    isActive
                      ? 'bg-gray-200/70 text-app-primary font-semibold'
                      : 'text-app-secondary hover:text-app-primary hover:bg-gray-100'
                  )
                }
              >
                <item.icon className="w-4 h-4 text-app-secondary" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom Area */}
      <div className="p-3 border-t border-[#E5E5E5] space-y-1">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-app-secondary hover:text-app-primary hover:bg-gray-100 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Store className="w-4 h-4 text-app-muted" />
            <span>Open Catalog</span>
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-app-muted" />
        </a>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
