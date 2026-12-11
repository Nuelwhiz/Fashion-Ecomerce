"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import ProductGrid from "@/components/products/ProductGrid";
import { useProductCatalog } from "@/store/product-store";

function toSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function CollectionPage() {
  const { slug } = useParams<{ slug: string }>();
  const products = useProductCatalog();
  const collectionProducts = useMemo(() => {
    if (slug === "best-sellers") {
      return products.filter((product) => product.featured);
    }
    if (slug === "new-arrivals") {
      return [...products].sort((first, second) => {
        const firstDate = first.createdAt ? new Date(first.createdAt).getTime() : first.id;
        const secondDate = second.createdAt ? new Date(second.createdAt).getTime() : second.id;
        return secondDate - firstDate;
      });
    }
    return products.filter((product) => toSlug(product.category) === slug);
  }, [products, slug]);
  const title =
    slug === "best-sellers"
      ? "Best Sellers"
      : slug === "new-arrivals"
        ? "New Arrivals"
        : products.find((product) => toSlug(product.category) === slug)?.category ??
        "Collection";

  return (
    <main className="min-h-[65vh] bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Link href="/collections" className="text-sm text-amber-700 hover:text-amber-900">
          ← All collections
        </Link>
        <div className="mb-10 mt-6">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-700">EMIFEX COLLECTION</p>
          <h1 className="mt-3 text-4xl font-medium text-zinc-950">{title}</h1>
          <p className="mt-3 text-sm text-zinc-500">{collectionProducts.length} pieces</p>
        </div>
        <ProductGrid products={collectionProducts} />
      </div>
    </main>
  );
}
