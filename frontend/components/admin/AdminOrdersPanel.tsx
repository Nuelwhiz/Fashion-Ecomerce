"use client";

import { useMemo, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import type { OrderStatus } from "@/data/models";
import { useEcommerceStore } from "@/store/ecommerce-store";

const statuses: OrderStatus[] = ["Pending", "Confirmed", "Processing", "Ready for dispatch", "Shipped", "Delivered", "Cancelled", "Refunded"];

export default function AdminOrdersPanel() {
  const orders = useEcommerceStore((state) => state.orders);
  const updateStatus = useEcommerceStore((state) => state.updateOrderStatus);
  const addNote = useEcommerceStore((state) => state.addOrderNote);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const visible = useMemo(() => orders.filter((order) => {
    const textMatch = `${order.id} ${order.customerName} ${order.customerEmail}`.toLowerCase().includes(query.trim().toLowerCase());
    return textMatch && (statusFilter === "all" || order.status === statusFilter);
  }), [orders, query, statusFilter]);
  const selectedOrder = orders.find((order) => order.id === selectedId);

  const submitNote = () => {
    if (!selectedId || !noteDraft.trim()) return;
    addNote(selectedId, noteDraft);
    setNoteDraft("");
  };

  return (
    <AdminShell title="Orders" description="Review purchases, update fulfillment, and keep an internal order history.">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input aria-label="Search orders" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Order ID, customer, email" className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm sm:w-80" />
        <select aria-label="Filter by order status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm"><option value="all">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select>
      </div>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
        <table className="w-full min-w-[880px] text-left">
          <thead className="bg-zinc-50 text-xs uppercase text-zinc-500"><tr><th className="px-4 py-3 font-medium">Order</th><th className="px-4 py-3 font-medium">Customer</th><th className="px-4 py-3 font-medium">Date</th><th className="px-4 py-3 font-medium">Total</th><th className="px-4 py-3 font-medium">Payment</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 text-right font-medium">Details</th></tr></thead>
          <tbody className="divide-y divide-zinc-100">
            {visible.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-3 text-sm font-medium">{order.id}</td>
                <td className="px-4 py-3"><p className="text-sm">{order.customerName}</p><p className="mt-1 text-xs text-zinc-400">{order.customerEmail}</p></td>
                <td className="px-4 py-3 text-sm text-zinc-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-sm">₦{order.total.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs text-zinc-600">{order.paymentStatus}</td>
                <td className="px-4 py-3"><select aria-label={`Status for ${order.id}`} value={order.status} onChange={(event) => updateStatus(order.id, event.target.value as OrderStatus)} className="max-w-40 rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-xs">{statuses.map((status) => <option key={status}>{status}</option>)}</select></td>
                <td className="px-4 py-3 text-right"><button type="button" onClick={() => setSelectedId(selectedId === order.id ? null : order.id)} className="text-sm text-amber-800 hover:underline">{selectedId === order.id ? "Close" : "View"}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!visible.length && <p className="p-8 text-center text-sm text-zinc-500">No orders match these filters.</p>}
      </div>
      {selectedOrder && (
        <section className="mt-4 rounded-xl border border-zinc-200 bg-white p-5">
          <div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-semibold">{selectedOrder.id} · {selectedOrder.customerName}</h2><p className="mt-1 text-sm text-zinc-500">{selectedOrder.customerPhone} · {selectedOrder.customerEmail}</p></div><p className="text-sm">{selectedOrder.delivery.address}, {selectedOrder.delivery.city}, {selectedOrder.delivery.state}</p></div>
          <div className="mt-4 space-y-2 border-y border-zinc-100 py-4">{selectedOrder.items.map((item, index) => <p key={`${item.id}-${index}`} className="flex justify-between gap-3 text-sm"><span>{item.name} × {item.quantity}{item.size ? ` · ${item.size}` : ""}{item.color ? ` · ${item.color}` : ""}</span><span>₦{(item.price * item.quantity).toLocaleString()}</span></p>)}</div>
          <div className="mt-4 grid gap-5 lg:grid-cols-2">
            <div><h3 className="text-sm font-medium">Status history</h3><div className="mt-2 space-y-2">{selectedOrder.history.map((entry, index) => <p key={`${entry.changedAt}-${index}`} className="text-xs text-zinc-500">{new Date(entry.changedAt).toLocaleString()} · {entry.changedBy}: {entry.status}</p>)}</div></div>
            <div><h3 className="text-sm font-medium">Internal notes</h3><div className="mt-2 flex gap-2"><input value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} aria-label="Internal note" placeholder="Add an internal note" className="min-w-0 flex-1 rounded-md border border-zinc-200 px-3 py-2 text-sm" /><button type="button" onClick={submitNote} className="rounded-md bg-zinc-900 px-3 text-xs text-white">Add</button></div><div className="mt-3 space-y-2">{selectedOrder.notes.map((note) => <p key={note.id} className="text-xs text-zinc-500">{note.text} · {note.author}</p>)}</div></div>
          </div>
        </section>
      )}
    </AdminShell>
  );
}
