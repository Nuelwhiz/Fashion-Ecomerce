"use client";

import { useMemo, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import type { DemoCartSession } from "@/data/models";
import { useEcommerceStore } from "@/store/ecommerce-store";

const statuses: DemoCartSession["status"][] = ["active", "checkout", "completed", "abandoned"];

export default function AdminCartsPanel() {
  const carts = useEcommerceStore((state) => state.cartSessions);
  const updateStatus = useEcommerceStore((state) => state.updateCartStatus);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const visible = useMemo(() => carts.filter((cart) => {
    const matchesText = `${cart.customerName} ${cart.id} ${cart.items.map((item) => item.name).join(" ")}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesText && (statusFilter === "all" || cart.status === statusFilter);
  }), [carts, query, statusFilter]);

  return (
    <AdminShell title="Cart sessions" description="Review browser-local cart snapshots and update their demo status.">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input aria-label="Search carts" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search customer or product" className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm sm:w-80" />
        <select aria-label="Filter carts by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm"><option value="all">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select>
      </div>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
        <table className="w-full min-w-[760px] text-left"><thead className="bg-zinc-50 text-xs uppercase text-zinc-500"><tr><th className="px-4 py-3 font-medium">Customer</th><th className="px-4 py-3 font-medium">Items</th><th className="px-4 py-3 font-medium">Value</th><th className="px-4 py-3 font-medium">Last updated</th><th className="px-4 py-3 font-medium">Status</th></tr></thead>
          <tbody className="divide-y divide-zinc-100">{visible.map((cart) => <tr key={cart.id}>
            <td className="px-4 py-3"><p className="text-sm font-medium">{cart.customerName}</p><p className="mt-1 text-[10px] text-zinc-400">{cart.id}</p></td>
            <td className="max-w-md px-4 py-3 text-xs text-zinc-600">{cart.items.map((item) => `${item.name} × ${item.quantity}`).join(", ") || "No items"}{cart.checkoutStage ? <span className="mt-1 block text-zinc-400">Checkout: {cart.checkoutStage}</span> : null}</td>
            <td className="px-4 py-3 text-sm">₦{cart.total.toLocaleString()}</td>
            <td className="px-4 py-3 text-xs text-zinc-500">{new Date(cart.updatedAt).toLocaleString()}</td>
            <td className="px-4 py-3"><select aria-label={`Status for cart ${cart.id}`} value={cart.status} onChange={(event) => updateStatus(cart.id, event.target.value as DemoCartSession["status"])} className="rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-xs">{statuses.map((status) => <option key={status}>{status}</option>)}</select></td>
          </tr>)}</tbody>
        </table>
        {!visible.length && <p className="p-8 text-center text-sm text-zinc-500">No cart sessions match these filters.</p>}
      </div>
    </AdminShell>
  );
}
