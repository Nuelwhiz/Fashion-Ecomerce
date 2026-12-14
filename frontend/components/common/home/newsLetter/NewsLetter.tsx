"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import MotionReveal from "@/components/common/home/MotionReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  };

  return (
    <section
      aria-labelledby="newsletter-title"
      className="bg-brand-charcoal py-16 text-brand-ivory sm:py-20 lg:py-24"
    >
      <MotionReveal className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-brand-champagne">
          A note from EMIFEX
        </p>
        <h2
          id="newsletter-title"
          className="mt-4 font-display text-4xl leading-tight sm:text-5xl"
        >
          A little inspiration, in your inbox.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-brand-ivory/70 sm:text-base">
          Hear about new arrivals, considered styling, and what is happening at
          the atelier.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <Input
            type="email"
            name="email"
            required
            placeholder="Your email address"
            aria-label="Your email address"
            onChange={() => setSubmitted(false)}
            className="h-12 min-w-0 flex-1 rounded-full border-white/30 bg-white px-5 text-brand-charcoal placeholder:text-[#746b5f] focus-visible:ring-brand-champagne"
          />
          <Button
            type="submit"
            className="h-12 rounded-full bg-brand-champagne px-6 text-brand-charcoal hover:bg-[#d2b37d] focus-visible:ring-brand-champagne"
          >
            Join the list
            <ArrowRight aria-hidden="true" />
          </Button>
        </form>
        <p role="status" aria-live="polite" className="mt-4 min-h-5 text-xs text-brand-ivory/70">
          {submitted
            ? "Thanks for your interest. This frontend demo does not save email addresses."
            : "No spam. Newsletter sign-ups are not stored in this frontend demo."}
        </p>
      </MotionReveal>
    </section>
  );
}
