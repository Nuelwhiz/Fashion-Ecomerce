"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import AccountNavigation from "@/components/account/AccountNavigation";
import { useEcommerceStore, useDemoHydration } from "@/store/ecommerce-store";

export default function AccountOrderDetailPage() {
  useDemoHydration();
  const { orderId } = useParams<{ orderId: string }>();
  const order = useEcommerceStore((state) =>
    state.orders.find((item) => item.id === orderId && item.customerId === state.currentUserId),
  );

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link href="/account/orders" className="text-sm text-amber-800 hover:underline">← Order history</Link>
        <h1 className="mt-4 text-3xl font-medium text-zinc-950">Track order</h1>
        <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          <AccountNavigation />
          {!order ? (
            <p className="min-w-0 rounded-xl border border-zinc-200 bg-white p-8 text-sm text-zinc-600">This order is not available in your account.</p>
          ) : (
            <section className="min-w-0 rounded-xl border border-zinc-200 bg-white p-6">
              <div className="flex flex-wrap justify-between gap-4 border-b border-zinc-100 pb-5">
                <div><p className="text-xs uppercase tracking-widest text-zinc-500">Order</p><h2 className="mt-1 font-medium">{order.id}</h2></div>
                <p className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-900">{order.status}</p>
              </div>
              <ol className="my-6 space-y-4">
                {order.history.map((entry, index) => (
                  <li key={`${entry.changedAt}-${index}`} className="flex gap-3 text-sm">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-600" />
                    <span><strong>{entry.status}</strong><span className="ml-2 text-zinc-500">{new Date(entry.changedAt).toLocaleString()}</span></span>
                  </li>
                ))}
              </ol>
              <div className="space-y-3 border-t border-zinc-100 pt-5">
                {order.items.map((item, index) => <p key={`${item.id}-${index}`} className="flex justify-between gap-4 text-sm"><span>{item.name} × {item.quantity}{item.size ? ` · ${item.size}` : ""}{item.color ? ` · ${item.color}` : ""}</span><span>₦{(item.price * item.quantity).toLocaleString()}</span></p>)}
              </div>
              <p className="mt-5 border-t border-zinc-100 pt-5 text-sm text-zinc-600">Delivering to {order.delivery.address}, {order.delivery.city}, {order.delivery.state}</p>
              <p className="mt-2 text-right font-semibold">Total ₦{order.total.toLocaleString()}</p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
