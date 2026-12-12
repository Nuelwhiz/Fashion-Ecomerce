"use client";

import Link from "next/link";
import AccountNavigation from "@/components/account/AccountNavigation";
import { useEcommerceStore, useDemoHydration } from "@/store/ecommerce-store";

export default function AccountOrdersPage() {
  useDemoHydration();
  const allOrders = useEcommerceStore((state) => state.orders);
  const userId = useEcommerceStore((state) => state.currentUserId);
  const orders = allOrders.filter((order) => order.customerId === userId);

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">Your account</p>
        <h1 className="mt-3 text-3xl font-medium text-zinc-950">Order history</h1>
        <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          <AccountNavigation />
          <section className="min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-white">
            {orders.length ? orders.map((order) => (
              <Link key={order.id} href={`/account/orders/${order.id}`} className="flex flex-col gap-3 border-b border-zinc-100 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-medium text-zinc-950">{order.id}</h2>
                  <p className="mt-1 text-sm text-zinc-500">{new Date(order.createdAt).toLocaleDateString()} · {order.items.length} products</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-zinc-600">₦{order.total.toLocaleString()}</span>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-900">{order.status}</span>
                </div>
              </Link>
            )) : <p className="p-8 text-sm text-zinc-500">No orders yet. Your completed demo orders will appear here.</p>}
          </section>
        </div>
      </div>
    </main>
  );
}
