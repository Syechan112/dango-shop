import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem } from '../types';

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (product: Product, quantity?: number, variantNote?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  getTotalCount: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,

      addItem: (product: Product, quantity = 1, variantNote?: string) => {
        if (!product.is_active || product.stock <= 0) return;
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.product.id === product.id && item.variant_note === variantNote
          );

          if (existingIndex > -1) {
            const updatedItems = [...state.items];
            const newQty = Math.min(
              product.stock,
              updatedItems[existingIndex].quantity + quantity
            );
            updatedItems[existingIndex] = {
              ...updatedItems[existingIndex],
              quantity: newQty,
            };
            return { items: updatedItems, isCartOpen: false };
          }

          const safeQty = Math.min(product.stock, Math.max(1, quantity));
          return {
            items: [...state.items, { product, quantity: safeQty, variant_note: variantNote }],
            isCartOpen: false,
          };
        });
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) => {
            if (item.product.id === productId) {
              const safeQty = Math.min(item.product.stock, quantity);
              return { ...item, quantity: safeQty };
            }
            return item;
          }),
        }));
      },

      clearCart: () => set({ items: [] }),

      setCartOpen: (open: boolean) => set({ isCartOpen: open }),

      getTotalCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },
    }),
    {
      name: 'dango-cart-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
