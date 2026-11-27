import React from 'react';
import { CustomModal } from '../../CustomModal';
import { Category } from '../../../types';

interface CategoryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: Partial<Category> | null;
  onChange: (cat: Partial<Category>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const CategoryFormModal: React.FC<CategoryFormModalProps> = ({
  isOpen,
  onClose,
  category,
  onChange,
  onSubmit,
}) => {
  if (!category) return null;

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      title={category.id ? 'Edit Category' : 'Create Category'}
      maxWidth="sm"
    >
      <form onSubmit={onSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
            Category Name
          </label>
          <input
            type="text"
            required
            value={category.name || ''}
            onChange={(e) => onChange({ ...category, name: e.target.value })}
            placeholder="e.g. Wagashi Desserts"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 font-medium text-app-primary focus:outline-none focus:border-[#4A6B53]"
          />
        </div>

        <div>
          <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
            Description
          </label>
          <input
            type="text"
            value={category.description || ''}
            onChange={(e) => onChange({ ...category, description: e.target.value })}
            placeholder="Brief description"
            className="w-full px-3 py-2 rounded-lg border border-gray-200 font-medium text-app-primary focus:outline-none focus:border-[#4A6B53]"
          />
        </div>

        <div>
          <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
            Display Order Priority
          </label>
          <input
            type="number"
            min={1}
            value={category.display_order || 1}
            onChange={(e) =>
              onChange({
                ...category,
                display_order: Number(e.target.value),
              })
            }
            className="w-full px-3 py-2 rounded-lg border border-gray-200 font-mono font-medium text-app-primary focus:outline-none focus:border-[#4A6B53]"
          />
        </div>

        <div className="pt-3 border-t border-gray-100 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 rounded-xl border border-gray-200 font-semibold text-app-secondary hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 py-2 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold shadow-tactile-sm transition-colors"
          >
            Save
          </button>
        </div>
      </form>
    </CustomModal>
  );
};
