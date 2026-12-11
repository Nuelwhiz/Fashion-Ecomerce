"use client";

import Link from "next/link";
import ProductGrid from "@/components/products/ProductGrid";
import { useProductCatalog } from "@/store/product-store";
import { useWishlistProductIds } from "@/store/wishlist-store";

export default function WishlistPage() {
  const products = useProductCatalog();
  const productIds = useWishlistProductIds();
  const savedProducts = products.filter((product) => productIds.includes(product.id));

  return (
    <main className="min-h-[65vh] bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">SAVED FOR LATER</p>
        <h1 className="mt-3 text-4xl font-medium text-zinc-950">Your Wishlist</h1>
        {savedProducts.length ? (
          <div className="mt-10"><ProductGrid products={savedProducts} /></div>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-zinc-300 p-10 text-center">
            <p className="text-zinc-600">Your wishlist is empty.</p>
            <Link href="/shop" className="mt-4 inline-block text-sm text-amber-700 hover:text-amber-900">
              Explore the collection
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
