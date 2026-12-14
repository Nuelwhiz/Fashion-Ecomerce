"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useProductCatalog } from "@/store/product-store";
import MotionReveal from "@/components/common/home/MotionReveal";
import ProductCard from "@/components/common/home/best-sellers/ProductCard";

export default function NewArrivals() {
  const products = useProductCatalog();
  const arrivals = useMemo(
    () =>
      products
        .filter((product) => (product.stock ?? 0) > 0)
        .sort((first, second) => {
          const firstDate = first.createdAt
            ? new Date(first.createdAt).getTime()
            : first.id;
          const secondDate = second.createdAt
            ? new Date(second.createdAt).getTime()
            : second.id;
          return secondDate - firstDate;
        })
        .slice(0, 4),
    [products],
  );

  return (
    <section
      id="new-arrivals"
      aria-labelledby="new-arrivals-title"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <MotionReveal>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7b6038]">
              Just arrived
            </p>
            <h2
              id="new-arrivals-title"
              className="mt-3 font-display text-4xl leading-tight text-brand-charcoal sm:text-5xl"
            >
              The latest edit
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#655d53] sm:text-base">
              Fresh pieces, selected for the way you move through the world.
            </p>
          </MotionReveal>
          <Link
            href="/new-arrivals"
            className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-brand-charcoal transition-colors hover:text-[#8a6b42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b42] sm:self-auto"
          >
            View all new arrivals
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        {arrivals.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
            {arrivals.map((product, index) => (
              <MotionReveal key={product.id} delay={index * 0.06}>
                <ProductCard {...product} />
              </MotionReveal>
            ))}
          </div>
        ) : (
          <p className="border border-dashed border-[#d5cabb] px-6 py-12 text-center text-sm text-[#655d53]">
            New pieces are on the way.{" "}
            <Link href="/shop" className="font-medium text-brand-charcoal underline underline-offset-4">
              Browse the current collection
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
