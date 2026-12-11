import Link from "next/link";

export default function PaymentPage() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#faf9f6] px-6 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-amber-700">EMIFEX · Demo payment</p>
      <h1 className="mt-3 text-3xl font-semibold text-zinc-950">Payment is part of checkout</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-zinc-500">Choose a simulated payment method during checkout. This frontend demo does not collect card details or process real payments.</p>
      <Link href="/checkout" className="mt-6 rounded-lg bg-zinc-950 px-6 py-3 text-sm font-medium text-white hover:bg-amber-700">Return to checkout</Link>
    </main>
  );
}
