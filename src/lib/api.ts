import { Store, Category, Product, Order, OrderStatus, PaymentStatus, SalesReportMetrics, SellerProfile } from '../types';
import { INITIAL_STORE, INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_ORDERS, MOCK_SELLER } from './mockData';
import { supabase, isSupabaseConfigured } from './supabase';
import { generateOrderNumber, generateTrackingToken } from './utils';

const STORAGE_KEYS = {
  STORE: 'dango_store',
  CATEGORIES: 'dango_categories',
  PRODUCTS: 'dango_products',
  ORDERS: 'dango_orders',
  SELLER_SESSION: 'dango_seller_session',
};

// Helper for local mock storage
function getStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage error:', e);
  }
}

export const api = {
  // Store info
  async getStoreBySlug(slug: string): Promise<Store | null> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('stores')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .single();
      if (!error && data) return data;
    }
    const store = getStorage<Store>(STORAGE_KEYS.STORE, INITIAL_STORE);
    // Ensure QRIS image points to the user's local physical QRIS
    if (!store.qris_image_url || store.qris_image_url.includes('qrserver')) {
      store.qris_image_url = INITIAL_STORE.qris_image_url;
      setStorage(STORAGE_KEYS.STORE, store);
    }
    return store.slug === slug || slug === 'maison-dango' || slug === 'store-dango-001' ? store : null;
  },

  async updateStore(updates: Partial<Store>): Promise<Store> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('stores')
        .update(updates)
        .eq('id', updates.id || INITIAL_STORE.id)
        .select()
        .single();
      if (!error && data) return data;
    }
    const current = getStorage<Store>(STORAGE_KEYS.STORE, INITIAL_STORE);
    const updated = { ...current, ...updates, updated_at: new Date().toISOString() };
    setStorage(STORAGE_KEYS.STORE, updated);
    return updated;
  },

  // Categories
  async getCategories(storeId: string): Promise<Category[]> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('store_id', storeId)
        .order('display_order', { ascending: true });
      if (!error && data) return data;
    }
    let cats = getStorage<Category[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    if (!cats.some((c) => c.id === 'cat-dessert')) {
      cats = INITIAL_CATEGORIES;
      setStorage(STORAGE_KEYS.CATEGORIES, cats);
    }
    return cats.sort((a, b) => a.display_order - b.display_order);
  },

  async saveCategory(cat: Partial<Category>): Promise<Category> {
    const cats = getStorage<Category[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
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
        store_id: INITIAL_STORE.id,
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
  },

  // Products
  async getProducts(storeId: string, categoryId?: string): Promise<Product[]> {
    if (isSupabaseConfigured && supabase) {
      let query = supabase.from('products').select('*').eq('store_id', storeId);
      if (categoryId) query = query.eq('category_id', categoryId);
      const { data, error } = await query;
      if (!error && data) return data;
    }
    let prods = getStorage<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    // If user's specific products are not yet in storage, initialize with INITIAL_PRODUCTS
    if (!prods.some((p) => p.id === 'prod-matcha-mori')) {
      prods = INITIAL_PRODUCTS;
      setStorage(STORAGE_KEYS.PRODUCTS, prods);
    }
    if (categoryId) {
      return prods.filter((p) => p.category_id === categoryId);
    }
    return prods;
  },

  async saveProduct(prod: Partial<Product>): Promise<Product> {
    let prods = getStorage<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    // If user's specific products are not yet in storage, initialize with INITIAL_PRODUCTS
    if (!prods.some((p) => p.id === 'prod-matcha-mori')) {
      prods = INITIAL_PRODUCTS;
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
      store_id: INITIAL_STORE.id,
      category_id: prod.category_id || INITIAL_CATEGORIES[0].id,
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
  },

  // Orders
  async createOrder(params: {
    customerName: string;
    customerPhone?: string;
    orderNotes?: string;
    items: { product: Product; quantity: number; variantNote?: string }[];
  }): Promise<Order> {
    const orderNumber = generateOrderNumber();
    const trackingToken = generateTrackingToken();
    const totalAmount = params.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      store_id: INITIAL_STORE.id,
      order_number: orderNumber,
      tracking_token: trackingToken,
      customer_name: params.customerName.trim(),
      customer_phone: params.customerPhone?.trim(),
      order_notes: params.orderNotes?.trim(),
      total_amount: totalAmount,
      payment_status: 'pending',
      order_status: 'pending_payment',
      expires_at: expiresAt,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      items: params.items.map((it, idx) => ({
        id: `item-${Date.now()}-${idx}`,
        order_id: `ord-${Date.now()}`,
        product_id: it.product.id,
        product_name: it.product.name,
        unit_price: it.product.price,
        quantity: it.quantity,
        subtotal: it.product.price * it.quantity,
        variant_note: it.variantNote,
        image_url: it.product.image_url,
      })),
    };

    // Save in storage
    const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    orders.unshift(newOrder);
    setStorage(STORAGE_KEYS.ORDERS, orders);

    // Deduct stock safely
    let prods = getStorage<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    // If user's specific products are not yet in storage, initialize with INITIAL_PRODUCTS
    if (!prods.some((p) => p.id === 'prod-matcha-mori')) {
      prods = INITIAL_PRODUCTS;
      setStorage(STORAGE_KEYS.PRODUCTS, prods);
    }
    params.items.forEach((it) => {
      const p = prods.find((prod) => prod.id === it.product.id);
      if (p) {
        p.stock = Math.max(0, p.stock - it.quantity);
      }
    });
    setStorage(STORAGE_KEYS.PRODUCTS, prods);

    return newOrder;
  },

  async getOrderByToken(token: string): Promise<Order | null> {
    const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    const order = orders.find((o) => o.tracking_token === token || o.id === token);
    return order || null;
  },

  async getOrders(): Promise<Order[]> {
    const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    return orders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  },

  // Seller Payment Verification
  async verifyPayment(orderId: string, action: 'confirm' | 'reject', notes?: string): Promise<Order> {
    const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');

    const order = orders[idx];
    if (action === 'confirm') {
      order.payment_status = 'verified';
      order.order_status = 'paid';
    } else {
      order.payment_status = 'rejected';
      order.order_status = 'cancelled';
    }
    order.updated_at = new Date().toISOString();
    orders[idx] = order;
    setStorage(STORAGE_KEYS.ORDERS, orders);
    return order;
  },

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order> {
    const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');

    orders[idx].order_status = status;
    orders[idx].updated_at = new Date().toISOString();
    setStorage(STORAGE_KEYS.ORDERS, orders);
    return orders[idx];
  },

  // Seller metrics & reports
  async getSalesReport(): Promise<SalesReportMetrics> {
    const orders = await this.getOrders();
    const products = await this.getProducts(INITIAL_STORE.id);

    // Paid & completed orders generate revenue
    const validOrders = orders.filter((o) => o.payment_status === 'verified' && o.order_status !== 'cancelled');
    const totalRevenue = validOrders.reduce((sum, o) => sum + o.total_amount, 0);

    const pendingOrdersCount = orders.filter(
      (o) => o.order_status === 'pending_payment' || o.order_status === 'waiting_verification'
    ).length;
    const completedOrdersCount = orders.filter((o) => o.order_status === 'completed').length;
    
    // Unique customers by name or phone
    const customerSet = new Set(orders.map((o) => o.customer_phone || o.customer_name));
    const totalCustomers = customerSet.size;

    const averageOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;

    // Sales by Date (last 7 days grouped)
    const dateMap: { [d: string]: { amount: number; count: number } } = {};
    validOrders.forEach((o) => {
      const d = o.created_at.slice(0, 10);
      if (!dateMap[d]) dateMap[d] = { amount: 0, count: 0 };
      dateMap[d].amount += o.total_amount;
      dateMap[d].count += 1;
    });

    const salesByDate = Object.entries(dateMap).map(([date, val]) => ({
      date,
      amount: val.amount,
      count: val.count,
    }));

    // Status distribution
    const statusMap: { [k in OrderStatus]?: number } = {};
    orders.forEach((o) => {
      statusMap[o.order_status] = (statusMap[o.order_status] || 0) + 1;
    });
    const statusDistribution = (Object.keys(statusMap) as OrderStatus[]).map((st) => ({
      status: st,
      count: statusMap[st] || 0,
    }));

    // Best-selling products
    const productSalesMap: { [id: string]: { qty: number; rev: number } } = {};
    validOrders.forEach((o) => {
      o.items?.forEach((it) => {
        if (!productSalesMap[it.product_id]) {
          productSalesMap[it.product_id] = { qty: 0, rev: 0 };
        }
        productSalesMap[it.product_id].qty += it.quantity;
        productSalesMap[it.product_id].rev += it.subtotal;
      });
    });

    const bestSellingProducts = Object.entries(productSalesMap)
      .map(([pid, data]) => {
        const prod = products.find((p) => p.id === pid) || {
          id: pid,
          store_id: INITIAL_STORE.id,
          category_id: '',
          name: 'Classic Dango',
          slug: 'classic',
          description: '',
          price: 35000,
          stock: 10,
          image_url: '',
          is_active: true,
          created_at: '',
          updated_at: '',
        };
        return {
          product: prod,
          quantitySold: data.qty,
          totalRevenue: data.rev,
        };
      })
      .sort((a, b) => b.quantitySold - a.quantitySold)
      .slice(0, 5);

    return {
      totalRevenue,
      totalOrders: orders.length,
      pendingOrdersCount,
      completedOrdersCount,
      totalCustomers,
      averageOrderValue,
      salesByDate,
      statusDistribution,
      bestSellingProducts,
    };
  },

  // Auth
  getSellerSession(): SellerProfile | null {
    return getStorage<SellerProfile | null>(STORAGE_KEYS.SELLER_SESSION, MOCK_SELLER);
  },

  loginSeller(email: string): SellerProfile {
    const profile: SellerProfile = {
      ...MOCK_SELLER,
      email: email || MOCK_SELLER.email,
    };
    setStorage(STORAGE_KEYS.SELLER_SESSION, profile);
    return profile;
  },

  logoutSeller(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.SELLER_SESSION);
    } catch {}
  },
};
