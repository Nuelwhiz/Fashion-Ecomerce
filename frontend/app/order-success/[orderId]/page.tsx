"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useDemoHydration, useEcommerceStore } from "@/store/ecommerce-store";

export default function OrderSuccessPage() {
  useDemoHydration();
  const { orderId } = useParams<{ orderId: string }>();
  const hydrated = useEcommerceStore((state) => state.hasHydrated);
  const order = useEcommerceStore((state) => state.orders.find((item) => item.id === orderId));

  if (!hydrated) return <main className="flex min-h-[65vh] items-center justify-center text-sm text-zinc-500">Loading order…</main>;
  if (!order) {
    return <main className="flex min-h-[65vh] flex-col items-center justify-center px-6 text-center"><h1 className="text-2xl font-semibold">Order not found</h1><p className="mt-2 text-sm text-zinc-500">This browser does not have a saved demo order with that ID.</p><Link href="/shop" className="mt-5 text-sm text-amber-800 hover:underline">Continue shopping</Link></main>;
  }

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-14 sm:px-8">
      <section className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-10">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-amber-700">Order placed · Demo</p>
        <h1 className="mt-3 text-3xl font-semibold text-zinc-950">Thank you, {order.customerName.split(" ")[0]}.</h1>
        <p className="mt-3 text-sm text-zinc-500">Your demo order <strong className="text-zinc-800">{order.id}</strong> is saved in this browser.</p>
        <div className="mt-7 space-y-3 border-y border-zinc-100 py-5 text-left">
          {order.items.map((item, index) => <p key={`${item.id}-${index}`} className="flex justify-between gap-4 text-sm"><span>{item.name} × {item.quantity}</span><span>₦{(item.price * item.quantity).toLocaleString()}</span></p>)}
          <p className="flex justify-between text-sm"><span>Delivery</span><span>₦{order.deliveryFee.toLocaleString()}</span></p>
          <p className="flex justify-between border-t border-zinc-100 pt-3 font-semibold"><span>Total</span><span>₦{order.total.toLocaleString()}</span></p>
        </div>
        <p className="mt-5 text-xs leading-5 text-zinc-500">Payment: {order.paymentStatus}. This is a frontend-only simulation and no payment was processed.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="rounded-md bg-zinc-950 px-5 py-3 text-sm text-white">Continue shopping</Link>
          {order.customerId !== "emifex-guest-session" && <Link href={`/account/orders/${order.id}`} className="rounded-md border border-zinc-200 px-5 py-3 text-sm">View order</Link>}
        </div>
      </section>
    </main>
  );
}
