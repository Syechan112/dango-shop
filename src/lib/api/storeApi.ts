import { Store, Category } from '../../types';
import { initialStore, initialCategories, STORAGE_KEYS, getStorage, setStorage } from './keys';

export async function getStoreBySlug(slug: string): Promise<Store | null> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('stores')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single();
    if (!error && data) {
      const store = { ...data };
      if (!store.logo_url) {
        store.logo_url = '/logo.jpeg';
      }
      // Ensure physical QRIS points to the local asset
      if (!store.qris_image_url || store.qris_image_url.includes('qrserver')) {
        store.qris_image_url = initialStore.qris_image_url;
        await supabase
          .from('stores')
          .update({ qris_image_url: store.qris_image_url })
          .eq('id', store.id);
      }
      return store;
    }
  }
  const store = getStorage<Store>(STORAGE_KEYS.STORE, initialStore);
  // Ensure QRIS image points to the user's local physical QRIS
  if (!store.qris_image_url || store.qris_image_url.includes('qrserver')) {
    store.qris_image_url = initialStore.qris_image_url;
  }
  setStorage(STORAGE_KEYS.STORE, store);
  return store.slug === slug || slug === 'maison-dango' || slug === 'store-dango-001' ? store : null;
}

export async function updateStore(updates: Partial<Store>): Promise<Store> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('stores')
      .update(updates)
      .eq('id', updates.id || initialStore.id)
      .select()
      .single();
    if (!error && data) return data;
  }
  const current = getStorage<Store>(STORAGE_KEYS.STORE, initialStore);
  const updated = { ...current, ...updates, updated_at: new Date().toISOString() };
  setStorage(STORAGE_KEYS.STORE, updated);
  return updated;
}

export async function getCategories(storeId: string): Promise<Category[]> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('store_id', storeId)
      .order('display_order', { ascending: true });
    if (!error && data) return data;
  }
  let cats = getStorage<Category[]>(STORAGE_KEYS.CATEGORIES, initialCategories);
  if (!cats.some((c) => c.id === 'cat-dessert')) {
    cats = initialCategories;
    setStorage(STORAGE_KEYS.CATEGORIES, cats);
  }
  return cats.sort((a, b) => a.display_order - b.display_order);
}

export async function saveCategory(cat: Partial<Category>): Promise<Category> {
  const cats = getStorage<Category[]>(STORAGE_KEYS.CATEGORIES, initialCategories);
  if (cat.id) {
    const idx = cats.findIndex((c) => c.id === cat.id);
    if (idx !== -1) {
      cats[idx] = { ...cats[idx], ...cat };
    }
    setStorage(STORAGE_KEYS.CATEGORIES, cats);
    return cats[idx];
  } else {
    const newCat: Category = {
      id: `cat-${Date.now()}`,
      store_id: initialStore.id,
      name: cat.name || 'New Category',
      slug: (cat.name || 'new').toLowerCase().replace(/\s+/g, '-'),
      description: cat.description,
      display_order: cats.length + 1,
      is_active: cat.is_active ?? true,
      created_at: new Date().toISOString(),
    };
    cats.push(newCat);
    setStorage(STORAGE_KEYS.CATEGORIES, cats);
    return newCat;
  }
}
