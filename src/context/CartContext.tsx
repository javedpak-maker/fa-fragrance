"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { siteConfig } from "@/config/site";
import type { BottleSize, Product } from "@/data/products";

export interface CartItem {
  key: string; // `${productId}-${size}`
  productId: string;
  slug: string;
  name: string;
  scentTag: string;
  size: BottleSize;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isMounted: boolean;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  isFreeDelivery: boolean;
  amountToFreeDelivery: number;
  freeDeliveryProgress: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, size: BottleSize, quantity?: number, openCart?: boolean) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const STORAGE_KEY = "fa-fragrance-cart-v1";
const EMPTY_ITEMS: CartItem[] = [];
const emptySubscribe = () => () => {};

let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_ITEMS;
const listeners = new Set<() => void>();

function emitCartChange() {
  listeners.forEach((listener) => listener());
}

function subscribeCart(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function writeCart(updater: (prev: CartItem[]) => CartItem[]) {
  const next = updater(getCartSnapshot());
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedItems = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota errors
    }
  }
  emitCartChange();
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  // Hydration-safe mounted flag & localStorage sync via useSyncExternalStore
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (!isDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isDrawerOpen]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (product: Product, size: BottleSize, quantity = 1, openCart = true) => {
      const key = `${product.id}-${size}`;
      const price = product.prices[size];
      const image = product.images[0]?.url || "/images/products/black-oud-bottle.svg";

      writeCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            scentTag: product.scentTag,
            size,
            price,
            image,
            quantity,
          },
        ];
      });

      showToast(`Added ${product.name} (${size}) to your bag`);
      if (openCart) {
        setIsDrawerOpen(true);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      writeCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    writeCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const removeItem = useCallback(
    (key: string) => {
      writeCart((prev) => prev.filter((item) => item.key !== key));
      showToast("Item removed from your bag");
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    writeCart(() => EMPTY_ITEMS);
  }, []);

  const computed = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const threshold = siteConfig.shipping.freeDeliveryThreshold;
    const isFreeDelivery = subtotal >= threshold && subtotal > 0;
    const deliveryFee =
      subtotal === 0 ? 0 : isFreeDelivery ? 0 : siteConfig.shipping.deliveryFee;
    const grandTotal = subtotal + deliveryFee;
    const amountToFreeDelivery = Math.max(0, threshold - subtotal);
    const freeDeliveryProgress = Math.min(
      100,
      Math.round((subtotal / threshold) * 100)
    );

    return {
      itemCount,
      subtotal,
      deliveryFee,
      grandTotal,
      isFreeDelivery,
      amountToFreeDelivery,
      freeDeliveryProgress,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isMounted,
        ...computed,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {/* Global Luxury Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 md:bottom-8"
        >
          <div className="flex items-center gap-2.5 rounded-full border border-[#D4AF37]/45 bg-[#141418]/95 px-5 py-3 text-sm font-medium text-[#F5F2EB] shadow-2xl backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
