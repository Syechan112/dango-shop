import React from 'react';
import { Search } from 'lucide-react';

interface SellerOrdersHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const SellerOrdersHeader: React.FC<SellerOrdersHeaderProps> = ({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
}) => {
  const tabs = [
    { id: 'all', label: 'All Orders' },
    { id: 'pending', label: 'Pending / Waiting' },
    { id: 'paid', label: 'Paid' },
    { id: 'processing', label: 'Processing' },
    { id: 'completed', label: 'Completed' },
    { id: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm space-y-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#171717] text-white shadow-tactile-sm'
                  : 'text-app-secondary hover:text-app-primary hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by order ID or name..."
            className="w-full pl-9 pr-3.5 py-2 bg-gray-50 rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:bg-white focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
          />
        </div>
      </div>
    </div>
  );
};
