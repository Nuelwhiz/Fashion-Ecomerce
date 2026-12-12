"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEcommerceStore } from "@/store/ecommerce-store";

const links = [
  { label: "Overview", href: "/account" },
  { label: "Orders", href: "/account/orders" },
  { label: "Wishlist", href: "/account/wishlist" },
  { label: "Profile", href: "/account/profile" },
  { label: "Addresses", href: "/account/addresses" },
];

export default function AccountNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const endSession = useEcommerceStore((state) => state.endSession);

  const handleLogout = () => {
    endSession();
    router.replace("/");
  };

  return (
    <aside className="h-fit min-w-0 rounded-xl border border-zinc-200 bg-white p-4">
      <nav className="flex gap-2 overflow-x-auto lg:flex-col">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`whitespace-nowrap rounded-md px-3 py-2 text-sm ${
              pathname === link.href || (link.href !== "/account" && pathname.startsWith(`${link.href}/`))
                ? "bg-amber-50 font-medium text-amber-900"
                : "text-zinc-600 hover:bg-zinc-50"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <button type="button" onClick={handleLogout} className="rounded-md px-3 py-2 text-left text-sm text-zinc-600 hover:bg-zinc-50">
          Sign out
        </button>
      </nav>
    </aside>
  );
}
