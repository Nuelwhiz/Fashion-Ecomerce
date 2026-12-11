"use client";

import ProductGrid from "@/components/products/ProductGrid";
import { useProductCatalog } from "@/store/product-store";

export default function NewArrivalsPage() {
  const products = useProductCatalog();
  const newArrivals = [...products].sort((first, second) => {
    const firstDate = first.createdAt ? new Date(first.createdAt).getTime() : first.id;
    const secondDate = second.createdAt ? new Date(second.createdAt).getTime() : second.id;
    return secondDate - firstDate;
  });

  return (
    <main className="min-h-[65vh] bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">JUST ADDED</p>
        <h1 className="mt-3 text-4xl font-medium text-zinc-950 sm:text-5xl">New Arrivals</h1>
        <p className="mb-10 mt-4 text-zinc-600">Fresh additions to the Emifex collection.</p>
        <ProductGrid products={newArrivals} />
      </div>
    </main>
  );
}
