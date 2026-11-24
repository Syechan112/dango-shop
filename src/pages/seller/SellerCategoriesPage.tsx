import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { CustomModal } from '../../components/CustomModal';
import { api } from '../../lib/api';
import { Category } from '../../types';
import { Plus, Edit2, Layers, CheckCircle } from 'lucide-react';

export const SellerCategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);

  const loadData = async () => {
    const list = await api.getCategories('store-dango-001');
    setCategories(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingCategory({
      name: '',
      description: '',
      display_order: categories.length + 1,
      is_active: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: Category) => {
    setEditingCategory({ ...c });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory || !editingCategory.name) return;
    await api.saveCategory(editingCategory);
    setIsModalOpen(false);
    await loadData();
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex">
      <SellerSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <SellerHeader
          title="Categories"
          subtitle="Organize your store catalog into intuitive customer browsing tabs"
        />

        <main className="p-6 lg:p-8 space-y-6 w-full flex-1">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-app-primary">Category Management</h3>
              <p className="text-xs text-app-secondary">
                {categories.length} active menu sections displayed in customer catalog
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold shadow-tactile-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-xl border border-gray-200/80 p-4 shadow-tactile-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="p-1.5 rounded-lg bg-[#4A6B53]/10 text-[#4A6B53]">
                      <Layers className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-mono text-app-muted">
                      Order: {cat.display_order}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-app-primary">{cat.name}</h4>
                  <p className="text-xs text-app-secondary mt-1">{cat.description || 'No description'}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Active</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => handleOpenEdit(cat)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-app-secondary hover:text-app-primary"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <CustomModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCategory?.id ? 'Edit Category' : 'Create Category'}
        maxWidth="sm"
      >
        {editingCategory && (
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                Category Name
              </label>
              <input
                type="text"
                required
                value={editingCategory.name || ''}
                onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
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
                value={editingCategory.description || ''}
                onChange={(e) =>
                  setEditingCategory({ ...editingCategory, description: e.target.value })
                }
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
                value={editingCategory.display_order || 1}
                onChange={(e) =>
                  setEditingCategory({
                    ...editingCategory,
                    display_order: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-gray-200 font-mono font-medium text-app-primary focus:outline-none focus:border-[#4A6B53]"
              />
            </div>

            <div className="pt-3 border-t border-gray-100 flex gap-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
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
        )}
      </CustomModal>
    </div>
  );
};
