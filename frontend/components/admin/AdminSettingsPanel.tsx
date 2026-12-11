"use client";

import { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function AdminSettingsPanel() {
  const settings = useEcommerceStore((state) => state.settings);
  const updateSettings = useEcommerceStore((state) => state.updateSettings);
  const [values, setValues] = useState(settings);
  const [saved, setSaved] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (![values.standardDeliveryFee, values.expressDeliveryFee, values.lowStockThreshold].every((value) => Number.isFinite(value) && value >= 0)) return;
    updateSettings(values);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AdminShell title="Store settings" description="Configure demo storefront details and operational thresholds.">
      <form onSubmit={submit} className="max-w-2xl space-y-5 rounded-xl border border-zinc-200 bg-white p-5">
        <label className="block text-sm font-medium">Store name<input required value={values.storeName} onChange={(event) => setValues({ ...values, storeName: event.target.value })} className="mt-2 block w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">Standard delivery fee (₦)<input type="number" min="0" step="1" value={values.standardDeliveryFee} onChange={(event) => setValues({ ...values, standardDeliveryFee: Number(event.target.value) })} className="mt-2 block w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" /></label>
          <label className="block text-sm font-medium">Express delivery fee (₦)<input type="number" min="0" step="1" value={values.expressDeliveryFee} onChange={(event) => setValues({ ...values, expressDeliveryFee: Number(event.target.value) })} className="mt-2 block w-full rounded-md border border-zinc-200 px-3 py-2 font-normal" /></label>
        </div>
        <label className="block text-sm font-medium">Low-stock alert threshold<input type="number" min="0" step="1" value={values.lowStockThreshold} onChange={(event) => setValues({ ...values, lowStockThreshold: Number(event.target.value) })} className="mt-2 block w-full rounded-md border border-zinc-200 px-3 py-2 font-normal sm:w-52" /></label>
        <div className="flex items-center gap-3"><button type="submit" className="rounded-md bg-zinc-900 px-4 py-2 text-sm text-white">Save settings</button>{saved && <p role="status" className="text-sm text-green-700">Settings saved in this browser.</p>}</div>
      </form>
    </AdminShell>
  );
}
