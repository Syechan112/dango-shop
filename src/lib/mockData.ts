import { Store, Category, Product, Order, SellerProfile } from '../types';

export const INITIAL_STORE: Store = {
  id: '11111111-1111-1111-1111-111111111111',
  name: 'Maison Dango & Matcha',
  slug: 'maison-dango',
  description: 'Authentic Kyoto-style hand-pounded dango and artisanal treats, crafted fresh daily in small batches.',
  logo_url: '/logo.jpeg',
  address: 'Jl. Senopati Raya No. 42, Kebayoran Baru, Jakarta Selatan',
  phone: '+62 812-3456-7890',
  qris_image_url: '/images/qris/qris.jpeg',
  is_active: true,
  payment_expiry_minutes: 15,
  created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
  updated_at: new Date().toISOString(),
};

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-dango',
    store_id: '11111111-1111-1111-1111-111111111111',
    name: 'Signature Dango',
    slug: 'signature-dango',
    description: 'Artisan hand-crafted chewy dango with specialty glazes',
    display_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat-dessert',
    store_id: '11111111-1111-1111-1111-111111111111',
    name: 'Artisan Treats',
    slug: 'artisan-treats',
    description: 'Delicate Japanese-fusion desserts and cakes',
    display_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '33333333-3333-3333-3333-333333333331',
    store_id: '11111111-1111-1111-1111-111111111111',
    category_id: 'cat-dango',
    name: 'Matcha Mori',
    slug: 'matcha-mori',
    description: 'Chewy artisan dango coated with rich stone-ground Uji matcha glaze and delicate matcha dust.',
    price: 45000,
    stock: 25,
    image_url: '/images/products/matcha-mori.webp',
    is_active: true,
    badge: 'Signature',
    sweetness_level: ['Original Uji', 'Less Sweet (50%)', 'Extra Glaze'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '33333333-3333-3333-3333-333333333332',
    store_id: '11111111-1111-1111-1111-111111111111',
    category_id: 'cat-dango',
    name: 'Choco Maru',
    slug: 'choco-maru',
    description: 'Decadent dark chocolate ganache draped over soft binchotan-toasted artisan mochi balls.',
    price: 44000,
    stock: 20,
    image_url: '/images/products/choco-maru.webp',
    is_active: true,
    badge: 'Best Seller',
    sweetness_level: ['Standard Rich Cocoa', 'Dark Intense (70%)'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '33333333-3333-3333-3333-333333333333',
    store_id: '11111111-1111-1111-1111-111111111111',
    category_id: 'cat-dessert',
    name: 'Fuwa Chiizu',
    slug: 'fuwa-chiizu',
    description: 'Fluffy Hokkaido baked cheese dessert paired with tender miniature shiratama dango bites.',
    price: 48000,
    stock: 18,
    image_url: '/images/products/fuwa-chiizu.webp',
    is_active: true,
    badge: 'Chef Favorite',
    sweetness_level: ['Original Delicate Sweet'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const INITIAL_ORDERS: Order[] = [];

export const MOCK_SELLER: SellerProfile = {
  id: 'seller-sean-001',
  email: 'sean.dango@maison.id',
  full_name: 'Sean Pratama',
  role: 'seller',
};
