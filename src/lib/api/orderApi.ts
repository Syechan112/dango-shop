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
  const orderNumber = generateOrderNumber();
  const trackingToken = generateTrackingToken();
  const totalAmount = params.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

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
  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, initialOrders);
  orders.unshift(newOrder);
  setStorage(STORAGE_KEYS.ORDERS, orders);

  // Deduct stock safely
  let prods = getStorage<Product[]>(STORAGE_KEYS.PRODUCTS, initialProducts);
  if (!prods.some((p) => p.id === 'prod-matcha-mori')) {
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
  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, initialOrders);
  const order = orders.find((o) => o.tracking_token === token || o.id === token);
  return order || null;
}

export async function getOrders(): Promise<Order[]> {
  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, initialOrders);
  // Migrate order item image URLs
  const migrated = orders.map(order => ({
    ...order,
    items: order.items?.map(item => ({
      ...item,
      image_url: item.image_url ? item.image_url.replace(/\.(jpg|jpeg)$/i, '.webp') : item.image_url,
    })),
  }));
  setStorage(STORAGE_KEYS.ORDERS, migrated);
  return migrated.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function verifyPayment(orderId: string, action: 'confirm' | 'reject', notes?: string): Promise<Order> {
  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, initialOrders);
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
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order> {
  const orders = getStorage<Order[]>(STORAGE_KEYS.ORDERS, initialOrders);
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx === -1) throw new Error('Order not found');

  orders[idx].order_status = status;
  orders[idx].updated_at = new Date().toISOString();
  setStorage(STORAGE_KEYS.ORDERS, orders);
  return orders[idx];
}
