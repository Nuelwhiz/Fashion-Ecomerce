"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/layout/Footer/Footer";
import Header from "@/components/layout/Header";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) return children;

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
