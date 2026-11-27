import { Product } from '../../types';
import { initialStore, initialCategories, initialProducts, STORAGE_KEYS, getStorage, setStorage } from './keys';

export async function getProducts(storeId: string, categoryId?: string): Promise<Product[]> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  if (isSupabaseConfigured && supabase) {
    let query = supabase.from('products').select('*').eq('store_id', storeId);
    if (categoryId) query = query.eq('category_id', categoryId);
    const { data, error } = await query;
    if (!error && data) return data;
  }
  let prods = getStorage<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  // If user's specific products are not yet in storage, initialize with INITIAL_PRODUCTS
  if (!prods.some((p) => p.id === 'prod-matcha-mori')) {
    prods = initialProducts;
    setStorage(STORAGE_KEYS.PRODUCTS, prods);
  }
  prods = prods.map((product) => ({
    ...product,
    image_url: product.image_url.replace(/\.(jpg|jpeg)$/i, '.webp'),
  }));
  setStorage(STORAGE_KEYS.PRODUCTS, prods);
  if (categoryId) {
    return prods.filter((p) => p.category_id === categoryId);
  }
  return prods;
}

export async function saveProduct(prod: Partial<Product>): Promise<Product> {
  let prods = getStorage<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  // If user's specific products are not yet in storage, initialize with INITIAL_PRODUCTS
  if (!prods.some((p) => p.id === 'prod-matcha-mori')) {
    prods = initialProducts;
    setStorage(STORAGE_KEYS.PRODUCTS, prods);
  }
  if (prod.id) {
    const idx = prods.findIndex((p) => p.id === prod.id);
    if (idx !== -1) {
      prods[idx] = { ...prods[idx], ...prod, updated_at: new Date().toISOString() };
      setStorage(STORAGE_KEYS.PRODUCTS, prods);
      return prods[idx];
    }
  }
  const newProd: Product = {
    id: `prod-${Date.now()}`,
    store_id: initialStore.id,
    category_id: prod.category_id || initialCategories[0].id,
    name: prod.name || 'New Dango Item',
    slug: (prod.name || 'new-item').toLowerCase().replace(/\s+/g, '-'),
    description: prod.description || '',
    price: prod.price || 35000,
    stock: prod.stock ?? 20,
    image_url: prod.image_url || 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&auto=format&fit=crop&q=80',
    is_active: prod.is_active ?? true,
    badge: prod.badge,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  prods.unshift(newProd);
  setStorage(STORAGE_KEYS.PRODUCTS, prods);
  return newProd;
}
