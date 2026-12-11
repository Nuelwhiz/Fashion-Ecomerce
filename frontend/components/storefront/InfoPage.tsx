type InfoPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { title: string; body: string }[];
};

export default function InfoPage({ eyebrow, title, intro, sections }: InfoPageProps) {
  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-16 sm:px-8 lg:py-24">
      <article className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-medium text-zinc-950 sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-zinc-600">{intro}</p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-medium text-zinc-950">{section.title}</h2>
              <p className="mt-3 leading-7 text-zinc-600">{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
