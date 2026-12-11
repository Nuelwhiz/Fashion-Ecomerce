"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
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
          <p className="text-xs uppercase tracking-[0.3em] text-amber-700">We are here to help</p>
          <h1 className="mt-3 text-4xl font-medium text-zinc-950 sm:text-5xl">Get in touch</h1>
          <p className="mt-5 max-w-lg leading-7 text-zinc-600">
            Ask us about a piece, a custom fitting, or an order. Share a few details and our team can follow up.
          </p>
          <div className="mt-8 space-y-3 text-sm text-zinc-600">
            <p>Lagos, Nigeria</p>
            <a className="block hover:text-amber-800" href="mailto:hello@emifex.com">hello@emifex.com</a>
          </div>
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
            How can we help?
            <textarea required name="message" rows={5} className="mt-2 w-full resize-y rounded-md border border-zinc-200 px-3 py-3 outline-none focus:border-amber-700" />
          </label>
          {submitted && (
            <p role="status" className="rounded-md bg-amber-50 p-3 text-sm text-amber-900">
              Your message is ready. Connect this form to a contact endpoint to deliver submissions.
            </p>
          )}
          <button type="submit" className="w-full rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-amber-700">
            Send message
          </button>
        </form>
      </div>
    </main>
  );
}
