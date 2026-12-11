"use client";

import Link from "next/link";
import { useProductCatalog } from "@/store/product-store";

export default function FeaturedCollection() {
  const products = useProductCatalog();
  const featuredProducts = products.filter((product) => product.featured).slice(0, 3);
  const displayedProducts = featuredProducts.length ? featuredProducts : products.slice(0, 3);

  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-amber-600">Featured Collection</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-medium leading-tight tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
              Designed with intention.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-zinc-500">
            Explore selected pieces from the Emifex collection, thoughtfully crafted for timeless style and exceptional detail.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {displayedProducts.map((product) => (
            <Link href={`/shop/${product.id}`} key={product.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">{product.category}</p>
                <div className="mt-2 flex items-start justify-between gap-4">
                  <h3 className="text-base font-medium text-zinc-950">{product.name}</h3>
                  <p className="whitespace-nowrap text-sm text-zinc-600">₦{product.price.toLocaleString()}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-14 flex justify-center">
          <Link href="/collections" className="border-b border-zinc-950 pb-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-950 transition-colors hover:border-amber-600 hover:text-amber-600">
            Explore Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
