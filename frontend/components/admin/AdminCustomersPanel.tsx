"use client";

import { useMemo, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function AdminCustomersPanel() {
  const allUsers = useEcommerceStore((state) => state.users);
  const users = allUsers.filter((user) => user.role === "customer");
  const orders = useEcommerceStore((state) => state.orders);
  const carts = useEcommerceStore((state) => state.cartSessions);
  const checkouts = useEcommerceStore((state) => state.checkouts);
  const activities = useEcommerceStore((state) => state.activities);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const visible = useMemo(() => users.filter((user) => `${user.fullName} ${user.email} ${user.phone}`.toLowerCase().includes(query.trim().toLowerCase())), [users, query]);
  const selected = users.find((user) => user.id === selectedId);

  return (
    <AdminShell title="Customers" description="Browse demo customers and their order, cart, checkout, and activity history.">
      <input aria-label="Search customers" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, phone" className="mb-4 w-full max-w-sm rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm" />
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
        <table className="w-full min-w-[680px] text-left"><thead className="bg-zinc-50 text-xs uppercase text-zinc-500"><tr><th className="px-4 py-3 font-medium">Customer</th><th className="px-4 py-3 font-medium">Joined</th><th className="px-4 py-3 font-medium">Orders</th><th className="px-4 py-3 font-medium">Addresses</th><th className="px-4 py-3 text-right font-medium">Details</th></tr></thead>
          <tbody className="divide-y divide-zinc-100">{visible.map((user) => <tr key={user.id}><td className="px-4 py-3"><p className="text-sm font-medium">{user.fullName}</p><p className="mt-1 text-xs text-zinc-400">{user.email} · {user.phone}</p></td><td className="px-4 py-3 text-sm text-zinc-500">{new Date(user.createdAt).toLocaleDateString()}</td><td className="px-4 py-3 text-sm">{orders.filter((order) => order.customerId === user.id).length}</td><td className="px-4 py-3 text-sm">{user.addresses.length}</td><td className="px-4 py-3 text-right"><button type="button" onClick={() => setSelectedId(selectedId === user.id ? null : user.id)} className="text-sm text-amber-800 hover:underline">{selectedId === user.id ? "Close" : "View"}</button></td></tr>)}</tbody>
        </table>
        {!visible.length && <p className="p-8 text-center text-sm text-zinc-500">No matching customers.</p>}
      </div>
      {selected && <section className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-5"><h2 className="font-medium">Orders</h2>{orders.filter((order) => order.customerId === selected.id).map((order) => <p key={order.id} className="mt-3 text-xs text-zinc-600">{order.id} · {order.status} · ₦{order.total.toLocaleString()}</p>)}</div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5"><h2 className="font-medium">Cart / checkout</h2>{carts.filter((cart) => cart.ownerId === selected.id).map((cart) => <p key={cart.id} className="mt-3 text-xs text-zinc-600">{cart.items.length} products · ₦{cart.total.toLocaleString()} · {cart.status}</p>)}{checkouts.filter((checkout) => checkout.ownerId === selected.id).map((checkout) => <p key={checkout.id} className="mt-2 text-xs text-zinc-600">Checkout · {checkout.stage} · {checkout.status}</p>)}</div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5"><h2 className="font-medium">Recent activity</h2>{activities.filter((activity) => activity.actorId === selected.id).slice(0, 6).map((activity) => <p key={activity.id} className="mt-3 text-xs text-zinc-600">{activity.action.replaceAll("_", " ")} · {new Date(activity.createdAt).toLocaleString()}</p>)}</div>
      </section>}
    </AdminShell>
  );
}
