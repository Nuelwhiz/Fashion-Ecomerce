import type { ReactNode } from "react";
import RequireRole from "@/components/auth/RequireRole";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return <RequireRole role="customer">{children}</RequireRole>;
}
