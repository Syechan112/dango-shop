import React from 'react';
import { Bell, Store } from 'lucide-react';
import { api } from '../lib/api';
import { Link } from 'react-router-dom';

interface SellerHeaderProps {
  title: string;
  subtitle?: string;
}

export const SellerHeader: React.FC<SellerHeaderProps> = ({ title, subtitle }) => {
  const seller = api.getSellerSession();
  const currentDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <header className="h-16 bg-white border-b border-[#E5E5E5] px-6 flex items-center justify-between sticky top-0 z-30">
      <div>
        <h1 className="text-base font-semibold text-app-primary">{title}</h1>
        {subtitle && <p className="text-xs text-app-secondary">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xs text-app-muted hidden md:inline font-mono">
          {currentDate}
        </span>

        {/* Public Store Quick Link */}
        <Link
          to="/"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border border-gray-200 text-app-secondary hover:text-app-primary hover:bg-gray-50 transition-colors"
        >
          <Store className="w-3.5 h-3.5" />
          <span>View Store</span>
        </Link>

        {/* Notifications */}
        <button
          type="button"
          className="relative p-2 rounded-lg text-app-muted hover:text-app-primary hover:bg-gray-100 transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500" />
        </button>

        {/* Avatar Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
          <div className="w-8 h-8 rounded-full bg-[#4A6B53] text-white flex items-center justify-center text-xs font-bold">
            {seller?.full_name ? seller.full_name[0] : 'S'}
          </div>
          <div className="hidden sm:block text-left">
            <span className="text-xs font-semibold text-app-primary block leading-none">
              {seller?.full_name || 'Sean Pratama'}
            </span>
            <span className="text-[10px] text-app-muted block leading-none mt-1">
              Store Owner
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
