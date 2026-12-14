"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MotionReveal from "@/components/common/home/MotionReveal";
import CategoryCard from "./CategoryCard";
import { categories } from "./CategoryData";

export default function FeaturedCategories() {
  return (
    <section
      aria-labelledby="featured-collections-title"
      className="bg-brand-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <MotionReveal>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7b6038]">
              Find your expression
            </p>
            <h2
              id="featured-collections-title"
              className="mt-3 font-display text-4xl leading-tight text-brand-charcoal sm:text-5xl"
            >
              Collections to make your own
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#655d53] sm:text-base">
              Explore considered looks for work, celebration, and everything
              in between.
            </p>
          </MotionReveal>
          <Link
            href="/collections"
            className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-brand-charcoal transition-colors hover:text-[#8a6b42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b42] sm:self-auto"
          >
            View all collections
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {categories.map((category, index) => (
            <MotionReveal key={category.id} delay={index * 0.08}>
              <CategoryCard {...category} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
