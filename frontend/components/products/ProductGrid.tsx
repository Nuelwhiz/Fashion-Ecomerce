"use client";

import Link from "next/link";
import type { Product } from "@/data/product";

export default function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) {
    return (
      <p className="rounded-xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500">
        No pieces found in this collection yet.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
      {products.map((product) => (
        <article className="group" key={product.id}>
          <Link
            href={`/shop/${product.id}`}
            aria-label={`View ${product.name}`}
            className="relative block aspect-[3/4] overflow-hidden bg-zinc-100"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
          <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            {product.category}
          </p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <Link
              href={`/shop/${product.id}`}
              className="text-sm font-medium text-zinc-950 hover:text-amber-700 sm:text-base"
            >
              {product.name}
            </Link>
            <span className="whitespace-nowrap text-sm text-zinc-600">
              ₦{product.price.toLocaleString()}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
