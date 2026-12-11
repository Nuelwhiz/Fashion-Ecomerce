"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import ProductEditor from "@/components/admin/ProductEditor";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function EditAdminProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const product = useEcommerceStore((state) => state.products.find((item) => item.id === Number(productId)));

  return (
    <AdminShell title="Edit product" description="Update catalog information, options, or inventory.">
      {product ? <ProductEditor product={product} /> : (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 text-sm text-zinc-600">
          Product not found. <Link href="/admin/products" className="text-amber-800 hover:underline">Return to products</Link>
        </div>
      )}
    </AdminShell>
  );
}
