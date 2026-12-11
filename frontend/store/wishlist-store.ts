"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type WishlistStore = {
  productIds: number[];
  toggleProduct: (id: number) => void;
};

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set) => ({
      productIds: [],
      toggleProduct: (id) =>
        set((state) => ({
          productIds: state.productIds.includes(id)
            ? state.productIds.filter((productId) => productId !== id)
            : [...state.productIds, id],
        })),
    }),
    {
      name: "emifex-wishlist-v1",
      skipHydration: true,
    },
  ),
);

let wishlistHydrationStarted = false;

export function useWishlistProductIds() {
  const productIds = useWishlistStore((state) => state.productIds);

  useEffect(() => {
    if (!wishlistHydrationStarted) {
      wishlistHydrationStarted = true;
      void useWishlistStore.persist.rehydrate();
    }
  }, []);

  return productIds;
}
