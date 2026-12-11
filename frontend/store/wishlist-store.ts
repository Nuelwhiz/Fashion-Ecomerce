"use client";

import { useEcommerceStore, useDemoHydration } from "@/store/ecommerce-store";

export const useWishlistStore = useEcommerceStore;

export function useWishlistProductIds() {
  useDemoHydration();
  return useEcommerceStore((state) => state.productIds);
}
