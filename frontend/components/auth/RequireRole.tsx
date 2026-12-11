"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import type { UserRole } from "@/data/models";
import { useDemoHydration, useEcommerceStore } from "@/store/ecommerce-store";

export default function RequireRole({
  role,
  children,
}: {
  role: UserRole;
  children: ReactNode;
}) {
  useDemoHydration();
  const pathname = usePathname();
  const router = useRouter();
  const hasHydrated = useEcommerceStore((state) => state.hasHydrated);
  const currentUserId = useEcommerceStore((state) => state.currentUserId);
  const users = useEcommerceStore((state) => state.users);
  const currentUser = users.find((user) => user.id === currentUserId);
  const isAllowed = currentUser?.role === role;

  useEffect(() => {
    if (hasHydrated && !isAllowed) {
      router.replace(role === "admin" ? "/admin/login" : "/login");
    }
  }, [hasHydrated, isAllowed, pathname, role, router]);

  if (!hasHydrated || !isAllowed) {
    return (
      <main className="flex min-h-[50vh] items-center justify-center bg-[#faf9f6] px-5">
        <p className="text-sm text-zinc-500">
          {!hasHydrated ? "Restoring your demo session…" : "Redirecting to sign in…"}
        </p>
      </main>
    );
  }

  return children;
}
