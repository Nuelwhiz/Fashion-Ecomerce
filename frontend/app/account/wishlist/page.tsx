"use client";

import Link from "next/link";
import AccountNavigation from "@/components/account/AccountNavigation";
import ProductGrid from "@/components/products/ProductGrid";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function AccountWishlistPage() {
  const allProducts = useEcommerceStore((state) => state.products);
  const productIds = useEcommerceStore((state) => state.productIds);
  const products = allProducts.filter((product) => product.published !== false && product.active !== false);
  const savedProducts = products.filter((product) => productIds.includes(product.id));

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[0.3em] text-amber-700">Your account</p><h1 className="mt-3 text-3xl font-medium text-zinc-950">Wishlist</h1>
        <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]"><AccountNavigation />
          <section className="min-w-0 rounded-xl border border-zinc-200 bg-white p-5 sm:p-7">
            {savedProducts.length ? <ProductGrid products={savedProducts} /> : <div className="py-10 text-center"><p className="text-sm text-zinc-600">Your wishlist is empty.</p><Link href="/shop" className="mt-4 inline-block text-sm text-amber-800 hover:underline">Explore the collection</Link></div>}
          </section>
        </div>
      </div>
    </main>
  );
}
