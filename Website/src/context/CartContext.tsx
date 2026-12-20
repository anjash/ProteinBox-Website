import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Product, SubscriptionPlan } from '../config/storeConfig';

export type PurchaseType = 'Single Bowl' | 'Subscription';

export interface CartItem {
  key: string;
  productId: string;
  productName: string;
  category: Product['category'];
  image: string;
  purchaseType: PurchaseType;
  subscriptionId?: SubscriptionPlan['id'];
  subscriptionLabel?: string;
  unitPrice: number | null;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  hasPendingPrices: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (params: {
    product: Product;
    purchaseType: PurchaseType;
    subscription?: SubscriptionPlan;
    quantity: number;
  }) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'proteinbox_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

function loadStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadStoredCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart: CartContextValue['addToCart'] = ({
    product,
    purchaseType,
    subscription,
    quantity,
  }) => {
    const safeQty = Math.max(1, quantity);
    const subId = purchaseType === 'Subscription' ? subscription?.id : undefined;
    const key = `${product.id}__${purchaseType}__${subId ?? 'single'}`;
    const unitPrice =
      purchaseType === 'Subscription'
        ? subscription?.totalPrice ?? null
        : product.singlePrice;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + safeQty } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          productName: product.name,
          category: product.category,
          image: product.image,
          purchaseType,
          subscriptionId: subId,
          subscriptionLabel:
            purchaseType === 'Subscription' ? subscription?.label : undefined,
          unitPrice,
          quantity: safeQty,
        },
      ];
    });
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity } : i))
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce(
      (sum, i) => sum + (i.unitPrice !== null ? i.unitPrice * i.quantity : 0),
      0
    );
    const hasPendingPrices = items.some((i) => i.unitPrice === null);

    return {
      items,
      totalItems,
      subtotal,
      hasPendingPrices,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
    };
  }, [items, isCartOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
