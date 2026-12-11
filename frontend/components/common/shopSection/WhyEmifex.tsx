import Link from "next/link";

const reasons = [
  {
    title: "Thoughtful craftsmanship",
    description: "Every piece is selected for its finish, fit, and attention to detail.",
  },
  {
    title: "Personal style",
    description: "Explore distinct collections and find pieces that feel like you.",
  },
  {
    title: "Made to last",
    description: "Timeless design and considered materials, made for more than one occasion.",
  },
];

export default function WhyEmifex() {
  return (
    <section className="bg-[#f7f6f2] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-amber-700">The Emifex Difference</p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl">Considered in every detail.</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-zinc-600">
            Our collection brings together confident silhouettes, considered details, and a personal approach to style.
          </p>
          <Link href="/about" className="mt-7 inline-block border-b border-zinc-900 pb-1 text-xs font-medium uppercase tracking-[0.2em] text-zinc-900 hover:text-amber-700">
            Discover Emifex
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {reasons.map((reason, index) => (
            <article key={reason.title} className="border-t border-zinc-300 pt-5">
              <span className="text-xs text-amber-700">0{index + 1}</span>
              <h3 className="mt-4 text-lg font-medium text-zinc-950">{reason.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
