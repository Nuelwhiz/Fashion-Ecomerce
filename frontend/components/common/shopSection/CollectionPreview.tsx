"use client";

import Link from "next/link";
import { useProductCatalog } from "@/store/product-store";

export default function CollectionPreview() {
  const products = useProductCatalog().slice(0, 6);

  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 border-b border-zinc-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-amber-600">The Collection</p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl">Explore our pieces</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-zinc-500">
            From everyday essentials to statement pieces, discover clothing designed to become part of your personal style.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
          {products.map((product) => (
            <Link href={`/shop/${product.id}`} key={product.id} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-400">{product.category}</p>
                <div className="mt-2 flex items-start justify-between gap-3">
                  <h3 className="text-sm font-medium text-zinc-950 sm:text-base">{product.name}</h3>
                  <p className="whitespace-nowrap text-sm text-zinc-600">₦{product.price.toLocaleString()}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <Link href="/shop" className="border border-zinc-950 px-8 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-950 transition-all hover:bg-zinc-950 hover:text-white">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
