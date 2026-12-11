"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import RequireRole from "@/components/auth/RequireRole";

export default function AdminGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/admin/login") return children;
  return <RequireRole role="admin">{children}</RequireRole>;
}
