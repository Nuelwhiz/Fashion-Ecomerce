"use client";

import { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function AdminActivitiesPanel() {
  const activities = useEcommerceStore((state) => state.activities);
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("all");
  const actions = [...new Set(activities.map((activity) => activity.action))];
  const visible = activities.filter((activity) => {
    const content = `${activity.actorName} ${activity.action} ${activity.productName ?? ""} ${activity.orderId ?? ""} ${activity.details ?? ""}`.toLowerCase();
    return content.includes(query.trim().toLowerCase()) && (action === "all" || activity.action === action);
  });

  return (
    <AdminShell title="Customer activity" description="Chronological, demo-only events from this browser. Sensitive credentials are never included.">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <input aria-label="Search activity" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people, events, products" className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm sm:w-80" />
        <select aria-label="Filter activity action" value={action} onChange={(event) => setAction(event.target.value)} className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm"><option value="all">All events</option>{actions.map((item) => <option key={item} value={item}>{item.replaceAll("_", " ")}</option>)}</select>
      </div>
      <section className="rounded-xl border border-zinc-200 bg-white">
        {visible.map((activity) => (
          <article key={activity.id} className="flex gap-4 border-b border-zinc-100 p-4 last:border-0">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-600" />
            <div className="min-w-0 flex-1">
              <p className="text-sm"><span className="font-medium">{activity.actorName}</span> · {activity.action.replaceAll("_", " ")}</p>
              {(activity.productName || activity.orderId || activity.details) && <p className="mt-1 truncate text-xs text-zinc-500">{activity.productName}{activity.orderId ? ` · ${activity.orderId}` : ""}{activity.details ? ` · ${activity.details}` : ""}</p>}
            </div>
            <time className="shrink-0 text-right text-[10px] text-zinc-400">{new Date(activity.createdAt).toLocaleString()}</time>
          </article>
        ))}
        {!visible.length && <p className="p-8 text-center text-sm text-zinc-500">No activity matches those filters.</p>}
      </section>
    </AdminShell>
  );
}
