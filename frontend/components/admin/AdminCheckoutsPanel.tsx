"use client";

import { useMemo, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import type { CheckoutStage } from "@/data/models";
import { useEcommerceStore } from "@/store/ecommerce-store";

const stages: CheckoutStage[] = ["initiated", "customer-information", "delivery-address", "delivery-method", "payment-method", "confirmation"];

export default function AdminCheckoutsPanel() {
  const checkouts = useEcommerceStore((state) => state.checkouts);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const visible = useMemo(() => checkouts.filter((checkout) =>
    `${checkout.customerName} ${checkout.id}`.toLowerCase().includes(query.trim().toLowerCase())
    && (status === "all" || checkout.status === status),
  ), [checkouts, query, status]);

  return (
    <AdminShell title="Checkouts" description="Inspect the stage and progress of local demo checkout attempts.">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input aria-label="Search checkouts" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search customer or checkout ID" className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm sm:w-80" />
        <select aria-label="Filter checkout status" value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm"><option value="all">All statuses</option><option value="in-progress">In progress</option><option value="completed">Completed</option><option value="abandoned">Abandoned</option></select>
      </div>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white">
        <table className="w-full min-w-[760px] text-left"><thead className="bg-zinc-50 text-xs uppercase text-zinc-500"><tr><th className="px-4 py-3 font-medium">Customer</th><th className="px-4 py-3 font-medium">Progress</th><th className="px-4 py-3 font-medium">Started</th><th className="px-4 py-3 font-medium">Updated</th><th className="px-4 py-3 font-medium">Status</th></tr></thead>
          <tbody className="divide-y divide-zinc-100">{visible.map((checkout) => <tr key={checkout.id}>
            <td className="px-4 py-3"><p className="text-sm font-medium">{checkout.customerName}</p><p className="mt-1 text-[10px] text-zinc-400">{checkout.id}</p></td>
            <td className="px-4 py-3"><p className="text-xs font-medium">{checkout.stage.replaceAll("-", " ")}</p><div className="mt-2 h-1.5 w-36 rounded-full bg-zinc-100"><div className="h-full rounded-full bg-amber-600" style={{ width: `${((stages.indexOf(checkout.stage) + 1) / stages.length) * 100}%` }} /></div></td>
            <td className="px-4 py-3 text-xs text-zinc-500">{new Date(checkout.startedAt).toLocaleString()}</td>
            <td className="px-4 py-3 text-xs text-zinc-500">{new Date(checkout.updatedAt).toLocaleString()}</td>
            <td className="px-4 py-3 text-xs capitalize text-zinc-600">{checkout.status.replaceAll("-", " ")}</td>
          </tr>)}</tbody>
        </table>
        {!visible.length && <p className="p-8 text-center text-sm text-zinc-500">No checkouts match these filters.</p>}
      </div>
    </AdminShell>
  );
}
