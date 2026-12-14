"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import MotionReveal from "@/components/common/home/MotionReveal";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-brand-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:py-14">
        <MotionReveal className="relative z-10">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-[#7b6038]">
            EMIFEX Atelier <span aria-hidden="true">·</span> Lagos, Nigeria
          </p>
          <h1 className="max-w-2xl font-display text-5xl leading-[0.98] tracking-[-0.035em] text-brand-charcoal sm:text-6xl lg:text-7xl xl:text-8xl">
            Tailored for{" "}
            <span className="italic text-[#8a6b42]">your</span> moments.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-[#655d53] sm:text-lg sm:leading-8">
            Modern African style, shaped with care. Discover pieces made to
            bring confidence to every occasion.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/new-arrivals"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-charcoal px-6 py-3 text-sm font-medium text-brand-ivory transition-colors hover:bg-[#34312c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b42] sm:px-7"
            >
              Explore new arrivals
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link
              href="/collections"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#b8aa96] px-6 py-3 text-sm font-medium text-brand-charcoal transition-colors hover:border-brand-charcoal hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b42]"
            >
              View collections
            </Link>
          </div>
          <a
            href="#new-arrivals"
            className="mt-12 inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#746b5f] transition-colors hover:text-brand-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b42]"
          >
            Discover the edit
            <ArrowDown aria-hidden="true" size={15} />
          </a>
        </MotionReveal>

        <MotionReveal delay={0.12} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden bg-brand-beige sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=88"
              alt="Fashion model wearing a vivid, tailored look against a city backdrop"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 55vw"
              className="object-cover object-center"
            />
          </div>
          <p className="absolute bottom-4 left-4 bg-brand-ivory/95 px-4 py-3 text-xs uppercase tracking-[0.16em] text-brand-charcoal sm:bottom-6 sm:left-6">
            Considered design. Personal style.
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
