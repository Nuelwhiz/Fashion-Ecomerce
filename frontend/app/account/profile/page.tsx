"use client";

import { useState, type FormEvent } from "react";
import AccountNavigation from "@/components/account/AccountNavigation";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function AccountProfilePage() {
  const user = useEcommerceStore((state) => state.users.find((item) => item.id === state.currentUserId));
  const updateProfile = useEcommerceStore((state) => state.updateProfile);
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [saved, setSaved] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateProfile({ fullName: fullName.trim(), phone: phone.trim() });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[0.3em] text-amber-700">Your account</p><h1 className="mt-3 text-3xl font-medium text-zinc-950">Profile</h1>
        <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]"><AccountNavigation />
          <form onSubmit={submit} className="w-full min-w-0 max-w-2xl space-y-5 rounded-xl border border-zinc-200 bg-white p-6">
            <label className="block text-sm font-medium">Full name<input required value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 block w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal" /></label>
            <label className="block text-sm font-medium">Email address<input type="email" disabled value={user?.email ?? ""} className="mt-2 block w-full rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2.5 font-normal text-zinc-500" /><span className="mt-1 block text-xs font-normal text-zinc-400">Email changes are unavailable in this frontend demo.</span></label>
            <label className="block text-sm font-medium">Phone number<input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-2 block w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal" /></label>
            <div className="flex items-center gap-3"><button type="submit" className="rounded-md bg-zinc-950 px-5 py-2.5 text-sm text-white">Save profile</button>{saved && <p role="status" className="text-sm text-green-700">Profile saved.</p>}</div>
          </form>
        </div>
      </div>
    </main>
  );
}
