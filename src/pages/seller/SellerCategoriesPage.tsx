import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { api } from '../../lib/api';
import { Category } from '../../types';
import { Plus, Edit2, Layers, CheckCircle } from 'lucide-react';
import { CategoryFormModal } from '../../components/seller/categories/CategoryFormModal';
import { initialStore } from '../../lib/api/keys';

export const SellerCategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);

  const loadData = async () => {
    const list = await api.getCategories(initialStore.id);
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
      <div className="flex-1 flex flex-col min-w-0 overflow-x-clip">
        <SellerHeader
          title="Categories"
          subtitle="Organize your store catalog into intuitive customer browsing tabs"
        />
        <main className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 w-full flex-1">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-5 shadow-tactile-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-app-primary">Category Management</h3>
              <p className="text-xs text-app-secondary">
                {categories.length} active menu sections displayed in customer catalog
              </p>
            </div>
            <button
              type="button"
              onClick={handleOpenAdd}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold shadow-tactile-sm transition-colors"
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

      <CategoryFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        category={editingCategory}
        onChange={setEditingCategory}
        onSubmit={handleSave}
      />
    </div>
  );
};
