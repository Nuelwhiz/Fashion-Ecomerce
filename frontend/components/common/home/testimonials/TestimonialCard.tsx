import { Quote, Star } from "lucide-react";
import type { Testimonial } from "./testimonialData";

interface Props {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: Props) {
  const initials = testimonial.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <figure className="flex h-full flex-col border border-[#ddd4c8] bg-white p-6 sm:p-8">
      <Quote
        aria-hidden="true"
        className="h-7 w-7 text-[#8a6b42]"
        strokeWidth={1.5}
      />
      <blockquote className="mt-6 flex-1 font-display text-xl leading-8 text-brand-charcoal sm:text-2xl">
        &ldquo;{testimonial.review}&rdquo;
      </blockquote>
      <div
        aria-label={`${testimonial.rating} out of 5 stars`}
        className="mt-6 flex gap-1 text-[#8a6b42]"
      >
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star
            aria-hidden="true"
            key={index}
            className="h-4 w-4 fill-current"
          />
        ))}
      </div>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-[#eee8df] pt-5">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-beige text-xs font-medium tracking-wide text-brand-charcoal"
        >
          {initials}
        </span>
        <span>
          <span className="block text-sm font-medium text-brand-charcoal">
            {testimonial.name}
          </span>
          <span className="mt-1 block text-xs text-[#655d53]">
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
