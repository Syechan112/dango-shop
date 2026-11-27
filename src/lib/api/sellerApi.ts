import { AppUser, SellerProfile } from '../../types';
import { useAuthStore } from '../../store/useAuthStore';

const toProfile = (user: AppUser): SellerProfile => ({
  id: user.id,
  email: user.email,
  full_name: user.name,
  role: user.role,
});

export function getSellerSession(): SellerProfile | null {
  const user = useAuthStore.getState().currentUser;
  return user?.is_active ? toProfile(user) : null;
}

export function loginSeller(email: string, password: string): SellerProfile {
  const result = useAuthStore.getState().login(email, password);
  if (!result.ok || !result.user) throw new Error(result.error || 'Email atau password salah');
  return toProfile(result.user);
}

export function logoutSeller(): void {
  useAuthStore.getState().logout();
}

export function isSellerAuthenticated(): boolean {
  return Boolean(getSellerSession());
}

export function getAllUsers(): AppUser[] {
  return useAuthStore.getState().users;
}

export function createSellerUser(name: string, email: string, password: string) {
  return useAuthStore.getState().createSeller(name, email, password);
}

export function toggleUserActive(id: string): void {
  useAuthStore.getState().toggleUserActive(id);
}
