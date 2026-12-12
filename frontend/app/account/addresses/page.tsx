"use client";

import { useState, type FormEvent } from "react";
import AccountNavigation from "@/components/account/AccountNavigation";
import type { Address } from "@/data/models";
import { useEcommerceStore } from "@/store/ecommerce-store";

const emptyAddress: Omit<Address, "id"> = { label: "", recipient: "", phone: "", street: "", city: "", state: "", isDefault: false };

export default function AccountAddressesPage() {
  const user = useEcommerceStore((state) => state.users.find((item) => item.id === state.currentUserId));
  const addAddress = useEcommerceStore((state) => state.addAddress);
  const updateAddress = useEcommerceStore((state) => state.updateAddress);
  const removeAddress = useEcommerceStore((state) => state.removeAddress);
  const [address, setAddress] = useState(emptyAddress);
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (![address.recipient, address.phone, address.street, address.city, address.state].every((value) => value.trim())) {
      setError("Complete all required delivery details.");
      return;
    }
    addAddress(address);
    setAddress(emptyAddress);
    setError("");
  };

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[0.3em] text-amber-700">Your account</p><h1 className="mt-3 text-3xl font-medium text-zinc-950">Saved addresses</h1>
        <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]"><AccountNavigation />
          <div className="min-w-0 space-y-5">
            <form onSubmit={submit} className="grid gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:grid-cols-2">
              <h2 className="text-lg font-medium sm:col-span-2">Add an address</h2>
              <AddressField label="Address label" value={address.label} onChange={(value) => setAddress({ ...address, label: value })} placeholder="Home, Office" />
              <AddressField label="Recipient name" required value={address.recipient} onChange={(value) => setAddress({ ...address, recipient: value })} />
              <AddressField label="Phone" required value={address.phone} onChange={(value) => setAddress({ ...address, phone: value })} />
              <AddressField label="Street address" required value={address.street} onChange={(value) => setAddress({ ...address, street: value })} />
              <AddressField label="City" required value={address.city} onChange={(value) => setAddress({ ...address, city: value })} />
              <AddressField label="State" required value={address.state} onChange={(value) => setAddress({ ...address, state: value })} />
              <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" checked={address.isDefault} onChange={(event) => setAddress({ ...address, isDefault: event.target.checked })} className="accent-amber-700" />Set as default delivery address</label>
              {error && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
              <button type="submit" className="w-fit rounded-md bg-zinc-950 px-5 py-2.5 text-sm text-white sm:col-span-2">Save address</button>
            </form>
            <section className="space-y-3">{user?.addresses.map((saved) => <article key={saved.id} className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-5">
              <div><p className="font-medium">{saved.label || "Delivery address"}{saved.isDefault && <span className="ml-2 rounded-full bg-amber-50 px-2 py-1 text-[10px] text-amber-900">Default</span>}</p><p className="mt-2 text-sm text-zinc-600">{saved.recipient} · {saved.phone}</p><p className="mt-1 text-sm text-zinc-500">{saved.street}, {saved.city}, {saved.state}</p></div>
              <div className="flex gap-3 text-sm"><button type="button" disabled={saved.isDefault} onClick={() => updateAddress(saved.id, { isDefault: true })} className="text-amber-800 disabled:text-zinc-400">Make default</button><button type="button" onClick={() => removeAddress(saved.id)} className="text-red-700">Remove</button></div>
            </article>)}
              {!user?.addresses.length && <p className="rounded-xl border border-dashed border-zinc-300 p-7 text-center text-sm text-zinc-500">You have no saved addresses.</p>}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

function AddressField({ label, value, onChange, required = false, placeholder }: { label: string; value: string; onChange: (value: string) => void; required?: boolean; placeholder?: string }) {
  return <label className="block text-sm font-medium">{label}<input required={required} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="mt-2 block w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal" /></label>;
}
