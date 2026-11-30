import React, { useEffect, useState } from 'react';
import { SellerSidebar } from '../../components/SellerSidebar';
import { SellerHeader } from '../../components/SellerHeader';
import { CustomSelect } from '../../components/CustomSelect';
import { api } from '../../lib/api';
import { Product, Category } from '../../types';
import { Plus, Search } from 'lucide-react';
import { SellerProductsTable } from '../../components/seller/products/SellerProductsTable';
import { ProductFormModal } from '../../components/seller/products/ProductFormModal';
import { initialStore } from '../../lib/api/keys';

export const SellerProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCatFilter, setSelectedCatFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const loadData = async () => {
    const [prods, cats] = await Promise.all([
      api.getProducts(initialStore.id),
      api.getCategories(initialStore.id),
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
      image_url: '/images/products/matcha-mori.webp',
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
      <div className="flex-1 flex flex-col min-w-0 overflow-x-clip">
        <SellerHeader
          title="Products Catalog"
          subtitle="Manage your fresh dango inventory, prices, and availability"
        />
        <main className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 w-full flex-1">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-5 shadow-tactile-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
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
              <div className="w-full sm:w-44">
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

          <SellerProductsTable
            products={filteredProducts}
            categories={categories}
            onEdit={handleOpenEdit}
          />
        </main>
      </div>

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={editingProduct}
        categories={categories}
        onChange={setEditingProduct}
        onSubmit={handleSaveProduct}
      />
    </div>
  );
};
