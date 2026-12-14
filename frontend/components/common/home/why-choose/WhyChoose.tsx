"use client";

import MotionReveal from "@/components/common/home/MotionReveal";
import FeatureCard from "./FeatureCard";
import { whyChooseData } from "./WhyChooseData";

export default function WhyChoose() {
  return (
    <section
      aria-labelledby="why-choose-title"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7b6038]">
            The EMIFEX difference
          </p>
          <h2
            id="why-choose-title"
            className="mt-3 font-display text-4xl leading-tight text-brand-charcoal sm:text-5xl"
          >
            Made to feel different
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#655d53] sm:text-base sm:leading-7">
            A more considered approach to getting dressed, from the first
            stitch to the final fit.
          </p>
        </MotionReveal>

        <div className="grid gap-px border border-[#ddd4c8] bg-[#ddd4c8] sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseData.map((feature, index) => (
            <MotionReveal key={feature.id} delay={index * 0.06}>
              <FeatureCard
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
