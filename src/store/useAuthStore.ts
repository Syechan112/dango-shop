import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppUser, SellerProfile, INITIAL_USERS } from '../types';

export interface AuthResult {
  ok: boolean;
  error?: string;
  user?: AppUser;
}

interface AuthState {
  users: AppUser[];
  currentUser: AppUser | null;

  login: (email: string, password: string) => AuthResult;
  logout: () => void;
  createSeller: (name: string, email: string, password: string) => AuthResult;
  toggleUserActive: (id: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: INITIAL_USERS,
      currentUser: null,

      login(email, password) {
        const user = get().users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
        if (!user || user.password !== password) {
          return { ok: false, error: 'Email atau password salah' };
        }
        if (!user.is_active) {
          return { ok: false, error: 'Akun seller nonaktif.' };
        }
        set({ currentUser: user });
        return { ok: true, user };
      },

      logout() {
        set({ currentUser: null });
      },

      createSeller(name, email, password) {
        const users = get().users;
        if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
          return { ok: false, error: 'Email sudah dipakai' };
        }
        const user: AppUser = {
          id: `user-${Date.now()}`,
          name,
          email: email.trim(),
          password,
          role: 'seller',
          is_active: true,
          created_at: new Date().toISOString(),
        };
        set({ users: [...users, user] });
        return { ok: true, user };
      },

      toggleUserActive(id) {
        set({
          users: get().users.map((u) => (u.id === id ? { ...u, is_active: !u.is_active } : u)),
        });
      },
    }),
    { name: 'dango_auth_store_v2' }
  )
);

export function useCurrentUser(): AppUser | null {
  return useAuthStore((s) => s.currentUser);
}
