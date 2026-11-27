export type PaymentStatus = 
  | 'pending'
  | 'verified'
  | 'rejected'
  | 'expired'
  | 'refunded';

export type OrderStatus = 
  | 'pending_payment'
  | 'waiting_verification'
  | 'paid'
  | 'processing'
  | 'completed'
  | 'cancelled'
  | 'expired';

export interface Store {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo_url: string;
  address: string;
  phone: string;
  qris_image_url: string;
  is_active: boolean;
  payment_expiry_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  store_id: string;
  name: string;
  slug: string;
  description?: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  store_id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
  is_active: boolean;
  badge?: string;
  sweetness_level?: string[];
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
  variant_note?: string;
  image_url?: string;
}

export interface Order {
  id: string;
  store_id: string;
  order_number: string;
  tracking_token: string;
  customer_name: string;
  customer_phone?: string;
  order_notes?: string;
  total_amount: number;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  expires_at: string;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant_note?: string;
}

export type UserRole = 'seller';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

export const INITIAL_USERS: AppUser[] = [
  {
    id: 'user-seller-dangoenak',
    name: 'Dango Enak',
    email: 'dangoenak@gmail.com',
    password: 'dangoenak123',
    role: 'seller',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'user-seller-1',
    name: 'Sean Pratama',
    email: 'sean.dango@maison.id',
    password: 'password123',
    role: 'seller',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'user-seller-2',
    name: 'Ari Pratama',
    email: 'ari.dango@maison.id',
    password: 'seller234',
    role: 'seller',
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

export interface SellerProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
}

export interface PaymentVerificationRecord {
  id: string;
  order_id: string;
  seller_id?: string;
  action: 'confirm' | 'reject';
  notes?: string;
  verified_at: string;
}

export interface SalesReportMetrics {
  totalRevenue: number;
  totalOrders: number;
  pendingOrdersCount: number;
  completedOrdersCount: number;
  totalCustomers: number;
  averageOrderValue: number;
  salesByDate: { date: string; amount: number; count: number }[];
  statusDistribution: { status: OrderStatus; count: number }[];
  bestSellingProducts: { product: Product; quantitySold: number; totalRevenue: number }[];
}
