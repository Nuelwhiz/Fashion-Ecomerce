import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MotionReveal from "@/components/common/home/MotionReveal";

export default function BrandIntroduction() {
  return (
    <section
      aria-labelledby="brand-introduction-title"
      className="overflow-hidden bg-brand-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <MotionReveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden bg-brand-beige sm:aspect-[5/4]">
            <Image
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85"
              alt="Contemporary fashion editorial in a warm city setting"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <span className="absolute -bottom-3 right-4 bg-brand-champagne px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-brand-charcoal sm:bottom-5 sm:right-5">
            Made with intention
          </span>
        </MotionReveal>

        <MotionReveal delay={0.08} className="lg:py-8">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7b6038]">
            The EMIFEX point of view
          </p>
          <h2
            id="brand-introduction-title"
            className="mt-4 max-w-xl font-display text-4xl leading-[1.08] text-brand-charcoal sm:text-5xl lg:text-6xl"
          >
            Style that feels like your own.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#655d53]">
            At EMIFEX, fashion is more than what you wear. It is confidence,
            craftsmanship, and individuality—thoughtfully brought together in
            pieces made for real moments.
          </p>
          <ul className="mt-7 space-y-3 border-t border-[#ddd4c8] pt-6 text-sm text-brand-charcoal sm:grid sm:grid-cols-2 sm:gap-x-5 sm:space-y-0">
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-5 bg-[#8a6b42]" />
              Considered craftsmanship
            </li>
            <li className="mt-3 flex items-center gap-3 sm:mt-0">
              <span aria-hidden="true" className="h-px w-5 bg-[#8a6b42]" />
              Personal expression
            </li>
          </ul>
          <Link
            href="/about"
            className="mt-8 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-brand-charcoal transition-colors hover:text-[#8a6b42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b42]"
          >
            Get to know EMIFEX
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
}
