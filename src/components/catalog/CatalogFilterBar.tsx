import React from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Category } from '../../types';

interface CatalogFilterBarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  totalProductsCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const CatalogFilterBar: React.FC<CatalogFilterBarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  totalProductsCount,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 scrollbar-none">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0"
        >
          {selectedCategory === 'all' && (
            <motion.div
              layoutId="category-pill"
              className="absolute inset-0 bg-[#171717] rounded-full"
              transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
            />
          )}
          <span
            className={`relative z-10 ${
              selectedCategory === 'all' ? 'text-white' : 'text-app-secondary hover:text-app-primary'
            }`}
          >
            All Items ({totalProductsCount})
          </span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0"
          >
            {selectedCategory === cat.id && (
              <motion.div
                layoutId="category-pill"
                className="absolute inset-0 bg-[#4A6B53] rounded-full"
                transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
              />
            )}
            <span
              className={`relative z-10 ${
                selectedCategory === cat.id
                  ? 'text-white'
                  : 'text-app-secondary hover:text-app-primary'
              }`}
            >
              {cat.name}
            </span>
          </button>
        ))}
      </div>

      <div className="relative w-full sm:w-64">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search dango or tea..."
          className="w-full pl-9 pr-3.5 py-2 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all shadow-tactile-sm"
        />
      </div>
    </div>
  );
};
