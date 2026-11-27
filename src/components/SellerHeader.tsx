import React from 'react';
import { Menu, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSellerUiStore } from '../store/useSellerUiStore';

interface SellerHeaderProps {
  title: string;
  subtitle?: string;
}

export const SellerHeader: React.FC<SellerHeaderProps> = ({ title, subtitle }) => {
  const openSidebar = useSellerUiStore((state) => state.openSidebar);
  const currentDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <header className="sticky top-3 z-30 mx-3 mt-3 h-14 rounded-xl border border-[#E5E5E5] bg-white/95 px-3 shadow-lg shadow-gray-200/40 backdrop-blur sm:mx-0 sm:mt-0 sm:h-16 sm:rounded-none sm:border-x-0 sm:border-t-0 sm:border-b sm:px-6 sm:shadow-none lg:top-0 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={openSidebar}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-1.5 rounded-lg text-app-secondary hover:text-app-primary hover:bg-gray-100 transition-colors shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-sm sm:text-base font-semibold text-app-primary truncate">{title}</h1>
          {subtitle && (
            <p className="text-[11px] sm:text-xs text-app-secondary truncate hidden sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <span className="text-xs text-app-muted hidden md:inline font-mono">
          {currentDate}
        </span>

        <Link
          to="/"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border border-gray-200 text-app-secondary hover:text-app-primary hover:bg-gray-50 transition-colors"
        >
          <Store className="w-3.5 h-3.5" />
          <span>View Store</span>
        </Link>


      </div>
    </header>
  );
};
