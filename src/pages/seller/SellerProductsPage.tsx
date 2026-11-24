import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { CustomModal } from '../../components/CustomModal';
import { CustomSelect } from '../../components/CustomSelect';
import { api } from '../../lib/api';
import { Product, Category } from '../../types';
import { formatIDR } from '../../lib/utils';
import { Plus, Search, Edit2, Package, Sparkles } from 'lucide-react';

export const SellerProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCatFilter, setSelectedCatFilter] = useState('all');

  // Modal form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const loadData = async () => {
    const [prods, cats] = await Promise.all([
      api.getProducts('store-dango-001'),
      api.getCategories('store-dango-001'),
    ]);
    setProducts(prods);
    setCategories(cats);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingProduct({
      name: '',
      price: 35000,
      stock: 20,
      category_id: categories[0]?.id || '',
      description: '',
      image_url: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      badge: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct({ ...p });
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name) return;

    await api.saveProduct(editingProduct);
    setIsModalOpen(false);
    await loadData();
  };

  const filteredProducts = products.filter((p) => {
    const matchCat = selectedCatFilter === 'all' || p.category_id === selectedCatFilter;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex">
      <SellerSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <SellerHeader
          title="Products Catalog"
          subtitle="Manage your fresh dango inventory, prices, and availability"
        />

        <main className="p-6 lg:p-8 space-y-6 w-full flex-1">
          {/* Action Bar */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-9 pr-3.5 py-2 bg-gray-50 rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:bg-white focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all"
                />
              </div>

              {/* Category selector */}
              <div className="w-44">
                <CustomSelect
                  options={[
                    { value: 'all', label: 'All Categories' },
                    ...categories.map((c) => ({ value: c.id, label: c.name })),
                  ]}
                  value={selectedCatFilter}
                  onChange={(val) => setSelectedCatFilter(val)}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenAdd}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white text-xs font-semibold shadow-tactile-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>

          {/* Products Grid / Table */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-tactile-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-100 text-app-muted uppercase tracking-wider font-semibold">
                  <th className="py-2.5 px-3">Item</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Price</th>
                  <th className="py-2.5 px-3">Stock</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredProducts.map((p) => {
                  const cat = categories.find((c) => c.id === p.category_id);
                  return (
                    <tr key={p.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image_url}
                            alt={p.name}
                            className="w-10 h-10 rounded-lg object-cover bg-gray-50 border border-gray-100 shrink-0"
                          />
                          <div>
                            <span className="font-semibold text-app-primary block">{p.name}</span>
                            {p.badge && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-[#4A6B53] font-semibold">
                                <Sparkles className="w-2.5 h-2.5" />
                                {p.badge}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-app-secondary">
                        {cat ? cat.name : 'General'}
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-app-primary">
                        {formatIDR(p.price)}
                      </td>
                      <td className="py-3 px-3 font-mono">
                        <span
                          className={`font-semibold ${
                            p.stock <= 5
                              ? 'text-rose-600'
                              : p.stock <= 15
                              ? 'text-orange-600'
                              : 'text-app-primary'
                          }`}
                        >
                          {p.stock} units
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                            p.is_active
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-gray-100 text-gray-500 border border-gray-200'
                          }`}
                        >
                          {p.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(p)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border border-gray-200 text-app-secondary hover:text-app-primary hover:bg-gray-50"
                        >
                          <Edit2 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Add / Edit Product Modal */}
      <CustomModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct?.id ? 'Edit Product' : 'Add New Product'}
        maxWidth="md"
      >
        {editingProduct && (
          <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
            <div>
              <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                Product Name
              </label>
              <input
                type="text"
                required
                value={editingProduct.name || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                placeholder="e.g. Kinako Dango Skewer"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                  Price (IDR)
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={editingProduct.price || 0}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, price: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-mono font-medium focus:outline-none focus:border-[#4A6B53]"
                />
              </div>

              <div>
                <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                  Stock
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={editingProduct.stock || 0}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-mono font-medium focus:outline-none focus:border-[#4A6B53]"
                />
              </div>
            </div>

            <div>
              <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                Category
              </label>
              <CustomSelect
                options={categories.map((c) => ({ value: c.id, label: c.name }))}
                value={editingProduct.category_id || categories[0]?.id || ''}
                onChange={(val) => setEditingProduct({ ...editingProduct, category_id: val })}
              />
            </div>

            <div>
              <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={editingProduct.description || ''}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, description: e.target.value })
                }
                placeholder="Char-grilled dango topped with..."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
              />
            </div>

            <div>
              <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                Image URL
              </label>
              <input
                type="url"
                value={editingProduct.image_url || ''}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, image_url: e.target.value })
                }
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
              />
            </div>

            <div>
              <label className="block text-app-secondary font-semibold uppercase tracking-wider mb-1">
                Highlight Badge (Optional)
              </label>
              <input
                type="text"
                value={editingProduct.badge || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })}
                placeholder="e.g. Best Seller, Limited"
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-app-primary font-medium focus:outline-none focus:border-[#4A6B53]"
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
                Save Product
              </button>
            </div>
          </form>
        )}
      </CustomModal>
    </div>
  );
};
