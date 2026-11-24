import React, { useState, useEffect } from 'react';
import { Store, Category, Product } from '../types';
import { api } from '../lib/api';
import { Navbar } from '../components/Navbar';
import { Product3DCard } from '../components/Product3DCard';
import { CustomModal } from '../components/CustomModal';
import { CartDrawer } from '../components/CartDrawer';
import { useCartStore } from '../store/useCartStore';
import { formatIDR } from '../lib/utils';
import { Search, MapPin, Phone, Sparkles, Check, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

export const CatalogPage: React.FC = () => {
  const [store, setStore] = useState<Store | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quickViewQty, setQuickViewQty] = useState(1);

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    async function loadData() {
      const storeData = await api.getStoreBySlug('maison-dango');
      if (storeData) {
        setStore(storeData);
        const [cats, prods] = await Promise.all([
          api.getCategories(storeData.id),
          api.getProducts(storeData.id),
        ]);
        setCategories(cats);
        setProducts(prods);
      }
    }
    loadData();
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchCategory = selectedCategory === 'all' || p.category_id === selectedCategory;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch && p.is_active;
  });

  const handleOpenQuickView = (prod: Product) => {
    setQuickViewProduct(prod);
    setSelectedVariant(prod.sweetness_level ? prod.sweetness_level[0] : '');
    setQuickViewQty(1);
  };

  const handleAddQuickViewToCart = () => {
    if (!quickViewProduct) return;
    addItem(quickViewProduct, quickViewQty, selectedVariant || undefined);
    setQuickViewProduct(null);
  };

  if (!store) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F4F6]">
        <div className="animate-pulse flex items-center gap-3">
          <span className="text-3xl">🍡</span>
          <span className="font-semibold text-app-primary">Loading Maison Dango...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] pb-24">
      <Navbar store={store} />

      {/* Hero Banner Section with Tactile Stage Accent */}
      <section className="relative overflow-hidden bg-white border-b border-[#E5E5E5] pt-8 pb-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#4A6B53]/10 text-[#4A6B53] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Charcoal Grilled Kyoto Mochi & Ceremonial Matcha
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-app-primary tracking-tight leading-tight">
              Authentic Kyoto Dango, Handcrafted Fresh Daily.
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-app-secondary leading-relaxed">
              Order directly via your smartphone without signing up. Select your favorites, pay via
              merchant QRIS, and receive an instant digital receipt.
            </p>

            {/* Store Meta Info */}
            <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-app-muted">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#4A6B53]" />
                {store.address}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#4A6B53]" />
                {store.phone}
              </span>
            </div>
          </div>

          {/* Hero Visual Card with Stage 3D Perspective */}
          <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden shadow-stage-3d border border-gray-100 group">
            <img
              src="https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800&auto=format&fit=crop&q=80"
              alt="Maison Dango Showcase"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
              <div className="text-white">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#E9F1EC]">
                  Chef's Special Selection
                </span>
                <p className="text-sm font-semibold">Kyoto Charcoal Mitarashi Dango</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Section */}
      <main className="max-w-6xl mx-auto px-4 mt-8">
        {/* Search & Category Filter Navigation with layoutId */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          {/* Category Tabs Pill Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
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
                All Items ({products.length})
              </span>
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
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

          {/* Search Bar with Tactile Input Styling */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dango or tea..."
              className="w-full pl-9 pr-3.5 py-2 bg-white rounded-xl border border-gray-200 text-xs font-medium text-app-primary placeholder:text-app-muted focus:outline-none focus:border-[#4A6B53] focus:ring-2 focus:ring-[#4A6B53]/15 transition-all shadow-tactile-sm"
            />
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200/80 p-12 text-center text-app-muted">
            <span className="text-4xl block mb-2">🍡</span>
            <p className="font-semibold text-app-primary">No products found</p>
            <p className="text-xs text-app-secondary mt-1">Try another category or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((prod) => (
              <Product3DCard
                key={prod.id}
                product={prod}
                onQuickView={handleOpenQuickView}
              />
            ))}
          </div>
        )}
      </main>

      {/* Quick View Product Modal */}
      <CustomModal
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        title="Product Details"
        maxWidth="md"
      >
        {quickViewProduct && (
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
              <img
                src={quickViewProduct.image_url}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-app-primary">{quickViewProduct.name}</h3>
                <span className="text-base font-mono font-bold text-[#4A6B53]">
                  {formatIDR(quickViewProduct.price)}
                </span>
              </div>
              <p className="mt-2 text-xs text-app-secondary leading-relaxed">
                {quickViewProduct.description}
              </p>
            </div>

            {/* Variant Options Selector */}
            {quickViewProduct.sweetness_level && quickViewProduct.sweetness_level.length > 0 && (
              <div>
                <label className="block text-xs font-semibold text-app-secondary uppercase tracking-wider mb-2">
                  Select Preference
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sweetness_level.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedVariant(opt)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                        selectedVariant === opt
                          ? 'border-[#4A6B53] bg-[#4A6B53]/10 text-[#4A6B53]'
                          : 'border-gray-200 text-app-secondary hover:border-gray-300'
                      }`}
                    >
                      {selectedVariant === opt && <Check className="w-3.5 h-3.5 text-[#4A6B53]" />}
                      <span>{opt}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Stepper & Add to Cart Action */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
              <div className="flex items-center border border-gray-200 rounded-lg p-0.5 bg-gray-50">
                <button
                  type="button"
                  onClick={() => setQuickViewQty(Math.max(1, quickViewQty - 1))}
                  className="p-2 rounded text-app-secondary hover:text-app-primary hover:bg-white transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-mono font-semibold text-app-primary">
                  {quickViewQty}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuickViewQty(Math.min(quickViewProduct.stock, quickViewQty + 1))
                  }
                  className="p-2 rounded text-app-secondary hover:text-app-primary hover:bg-white transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={handleAddQuickViewToCart}
                className="flex-1 py-2.5 rounded-xl bg-[#171717] hover:bg-[#4A6B53] text-white font-semibold text-xs sm:text-sm transition-colors shadow-tactile-sm"
              >
                Add {quickViewQty} to Order • {formatIDR(quickViewProduct.price * quickViewQty)}
              </motion.button>
            </div>
          </div>
        )}
      </CustomModal>

      {/* Cart Drawer Container */}
      <CartDrawer />
    </div>
  );
};
