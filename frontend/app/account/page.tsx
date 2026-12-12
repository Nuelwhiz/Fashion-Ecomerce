"use client";

import Link from "next/link";
import AccountNavigation from "@/components/account/AccountNavigation";
import { useEcommerceStore, useDemoHydration } from "@/store/ecommerce-store";

export default function AccountPage() {
  useDemoHydration();
  const user = useEcommerceStore((state) => state.users.find((item) => item.id === state.currentUserId));
  const allOrders = useEcommerceStore((state) => state.orders);
  const userId = useEcommerceStore((state) => state.currentUserId);
  const orders = allOrders.filter((order) => order.customerId === userId);

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700">Customer account</p>
        <h1 className="mt-3 text-3xl font-medium text-zinc-950">Welcome, {user?.fullName}</h1>
        <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          <AccountNavigation />
          <div className="min-w-0 space-y-6">
            <section className="rounded-xl border border-zinc-200 bg-white p-6">
              <h2 className="text-lg font-medium text-zinc-950">Your account</h2>
              <p className="mt-2 text-sm text-zinc-600">Manage your profile, saved addresses, wishlist, and orders.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link href="/account/orders" className="rounded-lg bg-zinc-50 p-4 text-sm hover:bg-amber-50">{orders.length} orders</Link>
                <Link href="/account/profile" className="rounded-lg bg-zinc-50 p-4 text-sm hover:bg-amber-50">{user?.email}</Link>
              </div>
            </section>
            <section className="rounded-xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-zinc-950">Recent orders</h2>
                <Link href="/account/orders" className="text-sm text-amber-800 hover:underline">View all</Link>
              </div>
              {orders.slice(0, 3).map((order) => (
                <Link key={order.id} href={`/account/orders/${order.id}`} className="mt-4 flex justify-between border-t border-zinc-100 pt-4 text-sm">
                  <span>{order.id} · {order.createdAt.slice(0, 10)}</span>
                  <span>{order.status}</span>
                </Link>
              ))}
              {!orders.length && <p className="mt-4 text-sm text-zinc-500">Your orders will appear here after checkout.</p>}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
