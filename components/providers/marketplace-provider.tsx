'use client';

import * as React from 'react';

import { ALL_PRODUCTS } from '@/lib/marketplace-data';
import type { Product } from '@/lib/marketplace-types';

type MarketplaceContextValue = {
  products: Product[];
  favorites: string[];
  compare: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  toggleCompare: (id: string) => void;
  isInCompare: (id: string) => boolean;
  clearCompare: () => void;
  getProduct: (id: string) => Product | undefined;
};

const MarketplaceContext = React.createContext<MarketplaceContextValue>({
  products: [],
  favorites: [],
  compare: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
  toggleCompare: () => {},
  isInCompare: () => false,
  clearCompare: () => {},
  getProduct: () => undefined,
});

const FAV_KEY = 'kisalu_favorites';
const CMP_KEY = 'kisalu_compare';
const MAX_COMPARE = 4;

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const [compare, setCompare] = React.useState<string[]>([]);

  React.useEffect(() => {
    try {
      const f = localStorage.getItem(FAV_KEY);
      if (f) setFavorites(JSON.parse(f));
      const c = localStorage.getItem(CMP_KEY);
      if (c) setCompare(JSON.parse(c));
    } catch {
      // ignore
    }
  }, []);

  const persistFav = (next: string[]) => {
    setFavorites(next);
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const persistCmp = (next: string[]) => {
    setCompare(next);
    try {
      localStorage.setItem(CMP_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const toggleFavorite = React.useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const next = prev.includes(id)
          ? prev.filter((x) => x !== id)
          : [...prev, id];
        try {
          localStorage.setItem(FAV_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const isFavorite = React.useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  );

  const toggleCompare = React.useCallback((id: string) => {
    setCompare((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((x) => x !== id);
        try {
          localStorage.setItem(CMP_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      }
      if (prev.length >= MAX_COMPARE) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(CMP_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const isInCompare = React.useCallback(
    (id: string) => compare.includes(id),
    [compare]
  );

  const clearCompare = React.useCallback(() => persistCmp([]), []);

  const getProduct = React.useCallback(
    (id: string) => ALL_PRODUCTS.find((p) => p.id === id),
    []
  );

  const value = React.useMemo(
    () => ({
      products: ALL_PRODUCTS,
      favorites,
      compare,
      toggleFavorite,
      isFavorite,
      toggleCompare,
      isInCompare,
      clearCompare,
      getProduct,
    }),
    [
      favorites,
      compare,
      toggleFavorite,
      isFavorite,
      toggleCompare,
      isInCompare,
      clearCompare,
      getProduct,
    ]
  );

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  return React.useContext(MarketplaceContext);
}
