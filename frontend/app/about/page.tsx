import About from "@/components/common/home/about/About";

export default function AboutPage() {
  return (
    <main>
      <div className="bg-[#faf9f6] px-5 pb-10 pt-16 text-center sm:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">Our story</p>
        <h1 className="mt-3 text-4xl font-medium text-zinc-950 sm:text-5xl">About Emifex</h1>
      </div>
      <About />
    </main>
  );
}
