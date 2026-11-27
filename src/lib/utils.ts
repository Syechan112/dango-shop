import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount).replace(/\s+/g, '');
}

export function generateOrderNumber(): string {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  return `ORD-${dateStr}-${randomSuffix}`;
}

export function generateTrackingToken(): string {
  const randomHex = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 8);
  return `trk-${randomHex}`;
}

// Versioned key prevents old pre-database tracking tokens from appearing.
export const GUEST_TOKENS_STORAGE_KEY = 'dango_guest_order_tokens_v2';

export function getGuestOrderTokens(): string[] {
  try {
    const raw = localStorage.getItem(GUEST_TOKENS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveGuestOrderToken(token: string): void {
  if (!token) return;
  const tokens = getGuestOrderTokens();
  if (!tokens.includes(token)) {
    tokens.unshift(token);
    localStorage.setItem(GUEST_TOKENS_STORAGE_KEY, JSON.stringify(tokens.slice(0, 20)));
  }
}

