"use client";

import { useMemo, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import type { DemoUser } from "@/data/models";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function AdminCustomersPanel() {
  const allUsers = useEcommerceStore((state) => state.users);
  const users = allUsers.filter((user) => user.role === "customer");
  const orders = useEcommerceStore((state) => state.orders);
  const carts = useEcommerceStore((state) => state.cartSessions);
  const checkouts = useEcommerceStore((state) => state.checkouts);
  const activities = useEcommerceStore((state) => state.activities);
  const setUserRestricted = useEcommerceStore((state) => state.setUserRestricted);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const visible = useMemo(
    () =>
      users.filter((user) =>
        `${user.fullName} ${user.email} ${user.phone}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [users, query],
  );
  const selected = users.find((user) => user.id === selectedId);

  const toggleRestriction = (userId: string, restricted: boolean) => {
    setUserRestricted(userId, restricted);
  };

  return (
    <AdminShell title="Users" description="Review customer accounts and restrict or restore access.">
      <input
        aria-label="Search users"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search name, email, phone"
        className="mb-4 w-full max-w-sm rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm"
      />
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[880px] text-left">
            <thead className="bg-zinc-50 text-xs uppercase text-zinc-500">
              <tr>
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 font-medium">Orders</th>
                <th className="px-4 py-3 font-medium">Addresses</th>
                <th className="px-4 py-3 font-medium">Account</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {visible.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium">{user.fullName}</p>
                    <p className="mt-1 text-xs text-zinc-400">{user.email} · {user.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-zinc-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {orders.filter((order) => order.customerId === user.id).length}
                  </td>
                  <td className="px-4 py-3 text-sm">{user.addresses.length}</td>
                  <td className="px-4 py-3">
                    <AccountStatus restricted={Boolean(user.restricted)} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedId(selectedId === user.id ? null : user.id)}
                        className="text-sm text-amber-800 hover:underline"
                      >
                        {selectedId === user.id ? "Close" : "Details"}
                      </button>
                      <RestrictionButton user={user} onToggle={toggleRestriction} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="divide-y divide-zinc-100 md:hidden">
          {visible.map((user) => (
            <article key={user.id} className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="break-words text-sm font-medium">{user.fullName}</h2>
                  <p className="mt-1 break-all text-xs text-zinc-500">{user.email}</p>
                  {user.phone && <p className="mt-1 text-xs text-zinc-500">{user.phone}</p>}
                </div>
                <AccountStatus restricted={Boolean(user.restricted)} />
              </div>
              <p className="text-xs text-zinc-500">
                Joined {new Date(user.createdAt).toLocaleDateString()} ·{" "}
                {orders.filter((order) => order.customerId === user.id).length} orders ·{" "}
                {user.addresses.length} addresses
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-100 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedId(selectedId === user.id ? null : user.id)}
                  className="text-sm text-amber-800 hover:underline"
                >
                  {selectedId === user.id ? "Close details" : "View details"}
                </button>
                <RestrictionButton user={user} onToggle={toggleRestriction} />
              </div>
            </article>
          ))}
        </div>

        {!visible.length && <p className="p-8 text-center text-sm text-zinc-500">No matching users.</p>}
      </div>

      {selected && (
        <section className="mt-4 grid min-w-0 gap-4 md:grid-cols-3">
          <div className="min-w-0 rounded-xl border border-zinc-200 bg-white p-5">
            <h2 className="font-medium">Orders</h2>
            {orders.filter((order) => order.customerId === selected.id).map((order) => (
              <p key={order.id} className="mt-3 break-words text-xs text-zinc-600">
                {order.id} · {order.status} · ₦{order.total.toLocaleString()}
              </p>
            ))}
          </div>
          <div className="min-w-0 rounded-xl border border-zinc-200 bg-white p-5">
            <h2 className="font-medium">Cart / checkout</h2>
            {carts.filter((cart) => cart.ownerId === selected.id).map((cart) => (
              <p key={cart.id} className="mt-3 text-xs text-zinc-600">
                {cart.items.length} products · ₦{cart.total.toLocaleString()} · {cart.status}
              </p>
            ))}
            {checkouts.filter((checkout) => checkout.ownerId === selected.id).map((checkout) => (
              <p key={checkout.id} className="mt-2 text-xs text-zinc-600">
                Checkout · {checkout.stage} · {checkout.status}
              </p>
            ))}
          </div>
          <div className="min-w-0 rounded-xl border border-zinc-200 bg-white p-5">
            <h2 className="font-medium">Recent activity</h2>
            {activities.filter((activity) => activity.actorId === selected.id).slice(0, 6).map((activity) => (
              <p key={activity.id} className="mt-3 text-xs text-zinc-600">
                {activity.action.replaceAll("_", " ")} · {new Date(activity.createdAt).toLocaleString()}
              </p>
            ))}
          </div>
        </section>
      )}
    </AdminShell>
  );
}

function AccountStatus({ restricted }: { restricted: boolean }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs ${restricted ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}>
      {restricted ? "Restricted" : "Active"}
    </span>
  );
}

function RestrictionButton({
  user,
  onToggle,
}: {
  user: Pick<DemoUser, "id" | "fullName" | "restricted">;
  onToggle: (userId: string, restricted: boolean) => void;
}) {
  const restricted = Boolean(user.restricted);
  return (
    <button
      type="button"
      onClick={() => onToggle(user.id, !restricted)}
      aria-label={`${restricted ? "Restore" : "Restrict"} account for ${user.fullName}`}
      className={`text-sm hover:underline ${restricted ? "text-emerald-800" : "text-red-700"}`}
    >
      {restricted ? "Restore account" : "Restrict account"}
    </button>
  );
}
