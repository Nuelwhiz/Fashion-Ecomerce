"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Boxes,
  ChartNoAxesCombined,
  ClipboardList,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEcommerceStore } from "@/store/ecommerce-store";

const navigation = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Orders", href: "/admin/orders", icon: ClipboardList },
  { label: "Users", href: "/admin/customers", icon: Users },
  { label: "Activities", href: "/admin/activities", icon: Activity },
  { label: "Carts", href: "/admin/carts", icon: ShoppingCart },
  { label: "Checkouts", href: "/admin/checkouts", icon: Boxes },
  { label: "Categories", href: "/admin/categories", icon: FolderKanban },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminShell({
  children,
  title,
  description,
}: {
  children: ReactNode;
  title?: string;
  description?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const endSession = useEcommerceStore((state) => state.endSession);
  const currentUser = useEcommerceStore((state) =>
    state.users.find((user) => user.id === state.currentUserId),
  );

  const handleLogout = () => {
    endSession();
    router.replace("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-zinc-900">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-5 lg:px-8">
        <Link href="/admin" className="text-sm font-bold tracking-[0.2em]">EMIFEX <span className="font-normal tracking-normal text-zinc-400">/ STUDIO</span></Link>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-zinc-500 sm:block">{currentUser?.fullName}</span>
          <button type="button" onClick={handleLogout} className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-950">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </header>
      <div className="mx-auto grid grid-cols-1 max-w-[1600px] gap-6 p-4 sm:p-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8 lg:p-8">
        <aside className="h-fit min-w-0 rounded-xl border border-zinc-200 bg-white p-3 lg:sticky lg:top-24">
          <nav aria-label="Admin navigation" className="flex gap-1 overflow-x-auto lg:flex-col">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active = pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                    active ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </Link>
              );
            })}
            <Link href="/admin/activities" className="hidden items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-600 hover:bg-zinc-100">
              <ChartNoAxesCombined className="h-4 w-4" aria-hidden="true" />
              Reports
            </Link>
          </nav>
          <div className="mt-4 border-t border-zinc-100 px-3 pt-4 text-xs leading-5 text-zinc-400">
            Local demo workspace<br />Changes are saved in this browser.
          </div>
        </aside>
        <main className="min-w-0">
          {(title || description) && (
            <div className="mb-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-700">EMIFEX / ADMIN</p>
              {title && <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>}
              {description && <p className="mt-2 text-sm text-zinc-500">{description}</p>}
            </div>
          )}
          {children}
        </main>
      </div>
      <footer className="border-t border-zinc-200 px-6 py-4 text-center text-xs text-zinc-400">
        Frontend demo only. Browser-local data is not secure or shared across devices.
      </footer>
    </div>
  );
}
