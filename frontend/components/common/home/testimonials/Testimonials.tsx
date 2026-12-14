"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import MotionReveal from "@/components/common/home/MotionReveal";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "./testimonialData";

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-title"
      className="bg-brand-ivory py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#7b6038]">
            Kind words
          </p>
          <h2
            id="testimonials-title"
            className="mt-3 font-display text-4xl leading-tight text-brand-charcoal sm:text-5xl"
          >
            Worn with confidence
          </h2>
          <p className="mt-4 text-sm leading-6 text-[#655d53] sm:text-base">
            A few words from people who have made EMIFEX part of their story.
          </p>
        </MotionReveal>

        <Carousel
          aria-label="Customer testimonials"
          opts={{ align: "start", loop: true }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="md:basis-1/2 xl:basis-1/3"
              >
                <TestimonialCard testimonial={testimonial} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex justify-end gap-2">
            <CarouselPrevious
              variant="outline"
              aria-label="Previous testimonial"
              className="static inset-auto m-0 h-10 w-10 translate-y-0 bg-white"
            />
            <CarouselNext
              variant="outline"
              aria-label="Next testimonial"
              className="static inset-auto m-0 h-10 w-10 translate-y-0 bg-white"
            />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
