import { useCallback, useEffect, useState } from 'react';
import type {
  CartItem,
  MenuItem,
  OrderRecord,
  ReservationRecord,
  UserProfile,
} from '../types/app';

const KEYS = {
  user: 'uai_tche_user_v1',
  cart: 'uai_tche_cart_v1',
  orders: 'uai_tche_orders_v1',
  reservations: 'uai_tche_reservations_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function useAppStore() {
  const [user, setUser] = useState<UserProfile | null>(() =>
    readStorage<UserProfile | null>(KEYS.user, null)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(KEYS.cart, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(KEYS.orders, [])
  );
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    readStorage<ReservationRecord[]>(KEYS.reservations, [])
  );

  useEffect(() => {
    if (user) {
      writeStorage(KEYS.user, user);
    } else {
      try {
        window.localStorage.removeItem(KEYS.user);
      } catch {
        // ignore
      }
    }
  }, [user]);

  useEffect(() => {
    writeStorage(KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    writeStorage(KEYS.reservations, reservations);
  }, [reservations]);

  const addToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const saveOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const addReservation = useCallback((reservation: ReservationRecord) => {
    setReservations((prev) => [reservation, ...prev]);
  }, []);

  const removeReservation = useCallback((id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  return {
    user,
    setUser,
    logout,
    cart,
    cartCount,
    cartTotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    orders,
    saveOrder,
    reservations,
    addReservation,
    removeReservation,
  };
}
