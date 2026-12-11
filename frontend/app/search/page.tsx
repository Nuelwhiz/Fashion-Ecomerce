"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import ProductGrid from "@/components/products/ProductGrid";
import { useProductCatalog } from "@/store/product-store";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const products = useProductCatalog();
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return [];
    return products.filter((product) =>
      `${product.name} ${product.category} ${product.description ?? ""}`
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [products, query]);

  return (
    <main className="min-h-[65vh] bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">SEARCH EMIFEX</p>
        <h1 className="mt-3 text-4xl font-medium text-zinc-950">Find a piece</h1>
        <label className="mt-8 flex max-w-2xl items-center gap-3 border-b border-zinc-300 py-3 focus-within:border-amber-700">
          <Search className="h-5 w-5 text-zinc-400" aria-hidden="true" />
          <span className="sr-only">Search products</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, category, or description"
            className="w-full bg-transparent text-zinc-950 outline-none placeholder:text-zinc-400"
          />
        </label>
        {query.trim() ? (
          <div className="mt-10">
            <p className="mb-6 text-sm text-zinc-500">{results.length} results</p>
            <ProductGrid products={results} />
          </div>
        ) : (
          <p className="mt-8 text-sm text-zinc-500">Start typing to search the catalog.</p>
        )}
      </div>
    </main>
  );
}
