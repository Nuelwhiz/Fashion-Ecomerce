"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products, type Product } from "@/data/product";

type NewProduct = Omit<Product, "id">;

type ProductStore = {
  products: Product[];
  addProduct: (product: NewProduct) => void;
  updateProduct: (id: number, product: NewProduct) => void;
  removeProduct: (id: number) => void;
};

export const useProductStore = create<ProductStore>()(
  persist(
    (set) => ({
      products,
      addProduct: (product) =>
        set((state) => ({
          products: [
            ...state.products,
            {
              ...product,
              id: Math.max(
                Date.now(),
                Math.max(0, ...state.products.map((item) => item.id)) + 1,
              ),
              createdAt: product.createdAt ?? new Date().toISOString(),
              active: product.active ?? true,
            },
          ],
        })),
      updateProduct: (id, product) =>
        set((state) => ({
          products: state.products.map((item) =>
            item.id === id ? { ...item, ...product, id } : item,
          ),
        })),
      removeProduct: (id) =>
        set((state) => ({
          products: state.products.filter((item) => item.id !== id),
        })),
    }),
    {
      name: "emifex-products-v1",
      skipHydration: true,
    },
  ),
);

let productHydrationStarted = false;

function hydrateProductStore() {
  if (!productHydrationStarted) {
    productHydrationStarted = true;
    void useProductStore.persist.rehydrate();
  }
}

export function useProductCatalog() {
  const productList = useProductStore((state) => state.products);

  useEffect(() => {
    hydrateProductStore();
  }, []);

  return productList.filter((product) => product.active !== false);
}

export function useAllProducts() {
  const productList = useProductStore((state) => state.products);

  useEffect(() => {
    hydrateProductStore();
  }, []);

  return productList;
}
