import { Order, OrderStatus, Product } from '../../types';
import { generateOrderNumber, generateTrackingToken } from '../utils';
import { initialStore, initialOrders, initialProducts, STORAGE_KEYS, getStorage, setStorage } from './keys';
import { saveGuestOrderToken } from '../utils';

export interface CreateOrderParams {
  customerName: string;
  customerPhone?: string;
  orderNotes?: string;
  items: { product: Product; quantity: number; variantNote?: string }[];
}

export async function createOrder(params: CreateOrderParams): Promise<Order> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  const orderNumber = generateOrderNumber();
  const trackingToken = generateTrackingToken();
  const totalAmount = params.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  // 1. Supabase Database Integration
  if (isSupabaseConfigured && supabase) {
    const { data: dbOrder, error: orderErr } = await supabase
      .from('orders')
      .insert({
        store_id: initialStore.id,
        order_number: orderNumber,
        tracking_token: trackingToken,
        customer_name: params.customerName.trim(),
        customer_phone: params.customerPhone?.trim() || null,
        order_notes: params.orderNotes?.trim() || null,
        total_amount: totalAmount,
        payment_status: 'pending',
        order_status: 'pending_payment',
        expires_at: expiresAt,
      })
      .select('*')
      .single();

    if (!orderErr && dbOrder) {
      const orderItems = params.items.map((it) => ({
        order_id: dbOrder.id,
        product_id: it.product.id.startsWith('prod-') ? null : it.product.id,
        product_name: it.product.name,
        unit_price: it.product.price,
        quantity: it.quantity,
        subtotal: it.product.price * it.quantity,
        variant_note: it.variantNote || null,
      }));

      await supabase.from('order_items').insert(orderItems);

      saveGuestOrderToken(trackingToken);

      return {
        ...dbOrder,
        items: params.items.map((it, idx) => ({
          id: `item-${Date.now()}-${idx}`,
          order_id: dbOrder.id,
          product_id: it.product.id,
          product_name: it.product.name,
          unit_price: it.product.price,
          quantity: it.quantity,
          subtotal: it.product.price * it.quantity,
          variant_note: it.variantNote,
          image_url: it.product.image_url,
        })),
      };
    }
  }

  // 2. Local Fallback
  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    store_id: initialStore.id,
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
  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
  orders.unshift(newOrder);
  setStorage(STORAGE_KEYS.ORDERS, orders);

  // Deduct stock safely
  let prods = getStorage<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  if (!prods.some((p) => p.slug === 'matcha-mori')) {
    prods = initialProducts;
  }
  params.items.forEach((it) => {
    const p = prods.find((prod) => prod.id === it.product.id);
    if (p) {
      p.stock = Math.max(0, p.stock - it.quantity);
    }
  });
  setStorage(STORAGE_KEYS.PRODUCTS, prods);

  // Save token for guest tracking
  saveGuestOrderToken(trackingToken);

  return newOrder;
}

export async function getOrderByToken(token: string): Promise<Order | null> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  if (isSupabaseConfigured && supabase) {
    // Check if token is a valid UUID format
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token);
    
    let query = supabase.from('orders').select('*, items:order_items(*)');
    if (isUuid) {
      query = query.or(`tracking_token.eq.${token},id.eq.${token}`);
    } else {
      query = query.eq('tracking_token', token);
    }

    const { data, error } = await query.maybeSingle();
    if (!error && data) return data;
  }

  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
  const order = orders.find((o) => o.tracking_token === token || o.id === token);
  return order || null;
}

export async function getOrders(): Promise<Order[]> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .select('*, items:order_items(*)')
      .order('created_at', { ascending: false });
    if (!error && data) return data;
  }

  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
  // Migrate order item image URLs
  const migrated = orders.map(order => ({
    ...order,
    items: order.items?.map(item => ({
      ...item,
      image_url: item.image_url ? item.image_url.replace(/\.(jpg|jpeg)$/i, '.webp') : item.image_url,
    })),
  }));
  return migrated.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function verifyPayment(orderId: string, action: 'confirm' | 'reject', notes?: string): Promise<Order> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  const paymentStatus = action === 'confirm' ? 'verified' : 'rejected';
  const orderStatus = action === 'confirm' ? 'paid' : 'cancelled';

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .update({
        payment_status: paymentStatus,
        order_status: orderStatus,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)
      .select('*, items:order_items(*)')
      .single();

    if (!error && data) {
      await supabase.from('payment_verifications').insert({
        order_id: orderId,
        action,
        notes: notes || null,
      });
      return data;
    }
  }

  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx === -1) throw new Error('Order not found');

  const order = orders[idx];
  order.payment_status = paymentStatus;
  order.order_status = orderStatus;
  order.updated_at = new Date().toISOString();
  orders[idx] = order;
  setStorage(STORAGE_KEYS.ORDERS, orders);
  return order;
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order> {
  const { supabase, isSupabaseConfigured } = await import('../supabase');
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .update({
        order_status: status,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)
      .select('*, items:order_items(*)')
      .single();
    if (!error && data) return data;
  }

  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx === -1) throw new Error('Order not found');

  orders[idx].order_status = status;
  orders[idx].updated_at = new Date().toISOString();
  setStorage(STORAGE_KEYS.ORDERS, orders);
  return orders[idx];
}
