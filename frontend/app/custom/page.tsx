"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function CustomDesignPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <Link href="/shop" className="text-sm text-amber-700 hover:text-amber-900">← Back to shop</Link>
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-amber-700">Made for you</p>
          <h1 className="mt-3 text-4xl font-medium text-zinc-950 sm:text-5xl">Request a custom design</h1>
          <p className="mt-5 leading-7 text-zinc-600">
            Tell us about the garment, occasion, and fit you have in mind. Our team can follow up to discuss details.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
          <label className="block text-sm font-medium text-zinc-700">
            Your name
            <input required name="name" autoComplete="name" className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-3 outline-none focus:border-amber-700" />
          </label>
          <label className="block text-sm font-medium text-zinc-700">
            Email address
            <input required type="email" name="email" autoComplete="email" className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-3 outline-none focus:border-amber-700" />
          </label>
          <label className="block text-sm font-medium text-zinc-700">
            Describe your design
            <textarea required name="design" rows={5} placeholder="Garment, occasion, colors, measurements or other details" className="mt-2 w-full resize-y rounded-md border border-zinc-200 px-3 py-3 outline-none focus:border-amber-700" />
          </label>
          {submitted && (
            <p role="status" className="rounded-md bg-amber-50 p-3 text-sm text-amber-900">
              Your request is ready. Connect a custom-orders endpoint to send it to the team.
            </p>
          )}
          <button type="submit" className="w-full rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-amber-700">
            Submit request
          </button>
        </form>
      </div>
    </main>
  );
}
