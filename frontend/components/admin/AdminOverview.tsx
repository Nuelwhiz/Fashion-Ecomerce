"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CircleDollarSign,
  ClipboardList,
  Package,
  ShoppingBag,
  Users,
} from "lucide-react";
import { useMemo } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useDemoHydration, useEcommerceStore } from "@/store/ecommerce-store";

const money = (value: number) => `₦${value.toLocaleString()}`;

export default function AdminOverview() {
  useDemoHydration();
  const products = useEcommerceStore((state) => state.products);
  const users = useEcommerceStore((state) => state.users);
  const orders = useEcommerceStore((state) => state.orders);
  const activities = useEcommerceStore((state) => state.activities);
  const cartSessions = useEcommerceStore((state) => state.cartSessions);
  const settings = useEcommerceStore((state) => state.settings);
  const paidOrders = orders.filter((order) => order.paymentStatus === "Paid (demo)" && order.status !== "Cancelled" && order.status !== "Refunded");
  const revenue = paidOrders.reduce((total, order) => total + order.total, 0);
  const pendingOrders = orders.filter((order) => order.status === "Pending").length;
  const completedOrders = orders.filter((order) => order.status === "Delivered").length;
  const customers = users.filter((user) => user.role === "customer");
  const publishedProducts = products.filter((product) => product.published !== false && product.active !== false);
  const lowStock = publishedProducts.filter((product) => (product.stock ?? 0) <= settings.lowStockThreshold).length;
  const abandonedCarts = cartSessions.filter((cart) => cart.status === "abandoned").length;
  const metrics = [
    { title: "Revenue", value: money(revenue), icon: CircleDollarSign, note: "From demo orders" },
    { title: "Orders", value: orders.length, icon: ClipboardList, note: `${pendingOrders} pending` },
    { title: "Customers", value: customers.length, icon: Users, note: `${completedOrders} delivered` },
    { title: "Published products", value: publishedProducts.length, icon: Package, note: `${lowStock} low stock` },
  ];
  const chart = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      const key = date.toLocaleDateString();
      return {
        key,
        label: date.toLocaleDateString(undefined, { weekday: "short" }),
        value: paidOrders.filter((order) => new Date(order.createdAt).toLocaleDateString() === key)
          .reduce((sum, order) => sum + order.total, 0),
      };
    });
    const max = Math.max(1, ...days.map((day) => day.value));
    return days.map((day) => ({ ...day, height: `${Math.max(4, (day.value / max) * 100)}%` }));
  }, [paidOrders]);
  const bestSellers = useMemo(() => {
    const sales = new Map<number, { name: string; quantity: number }>();
    for (const order of orders) {
      for (const item of order.items) {
        const current = sales.get(item.id) ?? { name: item.name, quantity: 0 };
        current.quantity += item.quantity;
        sales.set(item.id, current);
      }
    }
    return [...sales.values()].sort((first, second) => second.quantity - first.quantity).slice(0, 5);
  }, [orders]);

  return (
    <AdminShell title="Overview" description="A live summary of demo sales, catalog health, and customer activity.">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ title, value, icon: Icon, note }) => (
          <section key={title} className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-zinc-500">{title}</p>
              <Icon className="h-4 w-4 text-amber-700" aria-hidden="true" />
            </div>
            <p className="mt-4 text-2xl font-semibold text-zinc-950">{value}</p>
            <p className="mt-1 text-xs text-zinc-400">{note}</p>
          </section>
        ))}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex items-start justify-between">
            <div><h2 className="font-semibold">Sales overview</h2><p className="mt-1 text-xs text-zinc-500">Order totals for the last seven days</p></div>
            <span className="text-xs text-zinc-400">NGN</span>
          </div>
          <div className="mt-8 flex h-48 items-end gap-3">
            {chart.map((day) => (
              <div key={day.key} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-[10px] text-zinc-500">{day.value ? money(day.value) : ""}</span>
                <div title={`${day.key}: ${money(day.value)}`} className="w-full max-w-12 rounded-t bg-amber-600/80" style={{ height: day.height }} />
                <span className="text-[10px] text-zinc-400">{day.label}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div><h2 className="font-semibold">Best sellers</h2><p className="mt-1 text-xs text-zinc-500">Units in placed orders</p></div>
            <ShoppingBag className="h-4 w-4 text-amber-700" aria-hidden="true" />
          </div>
          <div className="mt-5 space-y-4">
            {bestSellers.map((item, index) => (
              <div key={`${item.name}-${index}`} className="flex items-center justify-between gap-4 text-sm">
                <span className="truncate"><span className="mr-3 text-xs text-zinc-400">0{index + 1}</span>{item.name}</span>
                <span className="shrink-0 text-zinc-500">{item.quantity} sold</span>
              </div>
            ))}
            {!bestSellers.length && <p className="text-sm text-zinc-500">Sales rankings appear after a demo order.</p>}
          </div>
        </section>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <section className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="flex items-center justify-between border-b border-zinc-100 p-5">
            <div><h2 className="font-semibold">Recent orders</h2><p className="mt-1 text-xs text-zinc-500">Latest customer checkouts</p></div>
            <Link href="/admin/orders" className="inline-flex items-center gap-1 text-xs text-amber-800 hover:underline">All orders <ArrowUpRight className="h-3 w-3" /></Link>
          </div>
          {orders.slice(0, 5).map((order) => (
            <Link key={order.id} href={`/admin/orders?selected=${encodeURIComponent(order.id)}`} className="flex items-center justify-between gap-4 border-b border-zinc-50 px-5 py-3 last:border-0">
              <div className="min-w-0"><p className="truncate text-sm font-medium">{order.customerName}</p><p className="mt-1 text-xs text-zinc-400">{order.id}</p></div>
              <div className="shrink-0 text-right"><p className="text-sm">{money(order.total)}</p><p className="mt-1 text-xs text-zinc-500">{order.status}</p></div>
            </Link>
          ))}
          {!orders.length && <p className="p-5 text-sm text-zinc-500">No demo orders yet.</p>}
        </section>
        <section className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="flex items-center justify-between border-b border-zinc-100 p-5">
            <div><h2 className="font-semibold">Customer activity</h2><p className="mt-1 text-xs text-zinc-500">Recent events in this browser</p></div>
            <Link href="/admin/activities" className="inline-flex items-center gap-1 text-xs text-amber-800 hover:underline">Activity log <ArrowUpRight className="h-3 w-3" /></Link>
          </div>
          {activities.slice(0, 5).map((activity) => (
            <div key={activity.id} className="border-b border-zinc-50 px-5 py-3 last:border-0">
              <p className="text-sm"><span className="font-medium">{activity.actorName}</span> {activity.action.replaceAll("_", " ")}</p>
              <p className="mt-1 text-xs text-zinc-400">{activity.details || activity.productName || activity.orderId || new Date(activity.createdAt).toLocaleString()}</p>
            </div>
          ))}
          {!activities.length && <p className="p-5 text-sm text-zinc-500">Customer actions will appear here.</p>}
          <div className="border-t border-zinc-100 px-5 py-3 text-xs text-zinc-500">{abandonedCarts} abandoned cart sessions</div>
        </section>
      </div>
    </AdminShell>
  );
}
