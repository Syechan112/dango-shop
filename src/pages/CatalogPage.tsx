import React, { useState, useEffect } from "react";
import { Store, Category, Product } from "../types";
import { api } from "../lib/api";
import { Navbar, FloatingCartButton } from "../components/Navbar";
import { CartDrawer } from "../components/CartDrawer";
import { useCartStore } from "../store/useCartStore";
import { CatalogHero } from "../components/catalog/CatalogHero";
import { CatalogFilterBar } from "../components/catalog/CatalogFilterBar";
import { ProductGrid } from "../components/catalog/ProductGrid";
import { QuickViewModal } from "../components/catalog/QuickViewModal";
import { CatalogSkeleton } from "../components/ui/PageSkeletons";

export const CatalogPage: React.FC = () => {
  const [store, setStore] = useState<Store | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );
  const [quickViewQty, setQuickViewQty] = useState(1);

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    async function loadData() {
      const storeData = await api.getStoreBySlug("maison-dango");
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
    const matchCategory =
      selectedCategory === "all" || p.category_id === selectedCategory;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch && p.is_active;
  });

  const handleOpenQuickView = (prod: Product) => {
    setQuickViewProduct(prod);
    setQuickViewQty(1);
  };

  const handleAddToCart = (product: Product, qty: number) => {
    addItem(product, qty);
  };

  if (!store) {
    return <CatalogSkeleton />;
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] pb-24">
      <Navbar store={store} />

      {/* Jarak antara Navbar dan Hero */}
      <div className="pt-4 sm:pt-6">
        <CatalogHero store={store} />
      </div>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        <CatalogFilterBar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          totalProductsCount={products.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <ProductGrid
          products={filteredProducts}
          onQuickView={handleOpenQuickView}
        />
      </main>

      <QuickViewModal
        quickViewProduct={quickViewProduct}
        quickViewQty={quickViewQty}
        setQuickViewQty={setQuickViewQty}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <FloatingCartButton />
      <CartDrawer />
    </div>
  );
};
