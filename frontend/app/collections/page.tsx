"use client";

import Link from "next/link";
import { useProductCatalog } from "@/store/product-store";

function toSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function CollectionsPage() {
  const products = useProductCatalog();
  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">EMIFEX COLLECTIONS</p>
        <h1 className="mt-3 text-4xl font-medium text-zinc-950 sm:text-5xl">Find your fit</h1>
        <p className="mt-4 max-w-xl text-zinc-600">
          Explore each collection, with every piece managed directly from the catalog.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/collections/${toSlug(category)}`}
              className="rounded-xl border border-zinc-200 bg-white p-7 transition hover:border-amber-600 hover:shadow-sm"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-amber-700">Collection</span>
              <h2 className="mt-3 text-xl font-medium text-zinc-950">{category}</h2>
              <p className="mt-2 text-sm text-zinc-500">
                {products.filter((product) => product.category === category).length} pieces
              </p>
            </Link>
          ))}
          <Link
            href="/new-arrivals"
            className="rounded-xl border border-zinc-200 bg-white p-7 transition hover:border-amber-600 hover:shadow-sm"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-amber-700">Just added</span>
            <h2 className="mt-3 text-xl font-medium text-zinc-950">New Arrivals</h2>
            <p className="mt-2 text-sm text-zinc-500">See the latest additions to our catalog.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
