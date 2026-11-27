import { Store, Category, Product, Order, SellerProfile } from '../../types';
import { INITIAL_STORE, INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_ORDERS, MOCK_SELLER } from '../mockData';

export const STORAGE_KEYS = {
  STORE: 'dango_store',
  CATEGORIES: 'dango_categories',
  PRODUCTS: 'dango_products',
  ORDERS: 'dango_orders',
  SELLER_SESSION: 'dango_seller_session',
};

// Helper for local mock storage
export function getStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Storage error:', e);
  }
}

export const initialStore = INITIAL_STORE;
export const initialCategories = INITIAL_CATEGORIES;
export const initialProducts = INITIAL_PRODUCTS;
export const initialOrders = INITIAL_ORDERS;
export const mockSeller = MOCK_SELLER;
