import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Order } from '../../types';
import { api } from '../../lib/api';
import { saveGuestOrderToken } from '../../lib/utils';
import { STORAGE_KEYS } from '../../lib/api/keys';

export function useLiveOrder(token?: string) {
  const { token: paramToken } = useParams<{ token?: string }>();
  const tokenToUse = token ?? paramToken;
  const [order, setOrder] = useState<Order | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasError, setHasError] = useState(false);

  const fetchOrder = useCallback(async (silent = false) => {
    if (!tokenToUse) {
      setHasError(true);
      return;
    }
    setIsRefreshing(true);
    try {
      const result = await api.getOrderByToken(tokenToUse);
      if (result) {
        setOrder(result);
        setHasError(false);
      } else {
        setHasError(true);
      }
    } catch {
      setHasError(true);
    } finally {
      setIsRefreshing(false);
    }
  }, [tokenToUse]);

  useEffect(() => {
    fetchOrder();
    if (tokenToUse) saveGuestOrderToken(tokenToUse);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.ORDERS) fetchOrder(true);
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') fetchOrder(true);
    };
    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onVisible);
    const interval = window.setInterval(() => fetchOrder(true), 15000);
    return () => {
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onVisible);
      clearInterval(interval);
    };
  }, [fetchOrder, tokenToUse]);

  return { order, isRefreshing, hasError, refresh: () => fetchOrder() };
}