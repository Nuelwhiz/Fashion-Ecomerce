"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useProductCatalog } from "@/store/product-store";
import MotionReveal from "@/components/common/home/MotionReveal";
import ProductCard from "./ProductCard";

export default function BestSellers() {
  const products = useProductCatalog();
  const bestSellers = useMemo(() => {
    const availableProducts = products.filter(
      (product) => (product.stock ?? 0) > 0,
    );
    const featuredProducts = availableProducts.filter(
      (product) => product.featured,
    );
    return (featuredProducts.length ? featuredProducts : availableProducts).slice(
      0,
      4,
    );
  }, [products]);

  return (
    <section
      aria-labelledby="best-sellers-title"
      className="bg-brand-charcoal py-16 text-brand-ivory sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <MotionReveal>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-brand-champagne">
              Loved and worn
            </p>
            <h2
              id="best-sellers-title"
              className="mt-3 font-display text-4xl leading-tight sm:text-5xl"
            >
              Best sellers
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-brand-ivory/70 sm:text-base">
              Pieces our community returns to, season after season.
            </p>
          </MotionReveal>
          <Link
            href="/collections/best-sellers"
            className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-brand-ivory transition-colors hover:text-brand-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-champagne sm:self-auto"
          >
            Shop best sellers
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        {bestSellers.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
            {bestSellers.map((product, index) => (
              <MotionReveal key={product.id} delay={index * 0.06}>
                <ProductCard {...product} />
              </MotionReveal>
            ))}
          </div>
        ) : (
          <p className="border border-white/15 px-6 py-12 text-center text-sm text-brand-ivory/75">
            Best sellers are being selected.{" "}
            <Link
              href="/shop"
              className="font-medium text-brand-champagne underline underline-offset-4"
            >
              Browse the collection
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
