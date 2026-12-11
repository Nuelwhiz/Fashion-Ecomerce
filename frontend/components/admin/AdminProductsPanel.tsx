"use client";

import Link from "next/link";
import { Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function AdminProductsPanel() {
  const products = useEcommerceStore((state) => state.products);
  const lowStockThreshold = useEcommerceStore((state) => state.settings.lowStockThreshold);
  const setPublished = useEcommerceStore((state) => state.setProductPublished);
  const removeProduct = useEcommerceStore((state) => state.removeProduct);
  const [query, setQuery] = useState("");
  const [publication, setPublication] = useState("all");
  const visible = useMemo(() => products.filter((product) => {
    const matchesText = `${product.name} ${product.category} ${product.sku ?? ""}`.toLowerCase().includes(query.trim().toLowerCase());
    const isPublished = product.published !== false && product.active !== false;
    const matchesPublication = publication === "all" || (publication === "published" ? isPublished : !isPublished);
    return matchesText && matchesPublication;
  }), [products, query, publication]);

  const handleRemove = (id: number, name: string) => {
    if (window.confirm(`Permanently remove "${name}" from the catalog?`)) removeProduct(id);
  };

  return (
    <AdminShell title="Products" description="Manage product details, pricing, stock, and storefront visibility.">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2">
            <Search className="h-4 w-4 text-zinc-400" aria-hidden="true" /><span className="sr-only">Search products</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, category, SKU" className="w-full bg-transparent text-sm outline-none sm:w-52" />
          </label>
          <select aria-label="Publication status" value={publication} onChange={(event) => setPublication(event.target.value)} className="rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm">
            <option value="all">All products</option><option value="published">Published</option><option value="unpublished">Unpublished</option>
          </select>
        </div>
        <Link href="/admin/products/new" className="rounded-md bg-zinc-950 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-amber-700">Add product</Link>
      </div>
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        {visible.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500"><tr><th className="px-4 py-3 font-medium">Product</th><th className="px-4 py-3 font-medium">Category</th><th className="px-4 py-3 font-medium">Price</th><th className="px-4 py-3 font-medium">Inventory</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 text-right font-medium">Actions</th></tr></thead>
              <tbody className="divide-y divide-zinc-100">
                {visible.map((product) => {
                  const isPublished = product.published !== false && product.active !== false;
                  return (
                    <tr key={product.id}>
                      <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="h-12 w-10 overflow-hidden rounded bg-zinc-100"><img src={product.image} alt="" className="h-full w-full object-cover" /></div><div><p className="font-medium">{product.name}</p><p className="mt-1 text-xs text-zinc-400">{product.sku || "No SKU"}{product.featured ? " · Featured" : ""}</p></div></div></td>
                      <td className="px-4 py-3 text-sm text-zinc-600">{product.category}</td>
                      <td className="px-4 py-3 text-sm">{product.discountPrice ? <><span className="font-medium">₦{product.discountPrice.toLocaleString()}</span><del className="ml-2 text-xs text-zinc-400">₦{product.price.toLocaleString()}</del></> : `₦${product.price.toLocaleString()}`}</td>
                      <td className="px-4 py-3 text-sm"><span className={(product.stock ?? 0) <= lowStockThreshold ? "text-amber-800" : "text-zinc-700"}>{product.stock ?? 0} in stock</span></td>
                      <td className="px-4 py-3"><button type="button" onClick={() => setPublished(product.id, !isPublished)} className={`rounded-full px-2.5 py-1 text-xs ${isPublished ? "bg-emerald-50 text-emerald-800" : "bg-zinc-100 text-zinc-500"}`}>{isPublished ? "Published" : "Unpublished"}</button></td>
                      <td className="px-4 py-3"><div className="flex justify-end gap-3"><Link href={`/admin/products/${product.id}/edit`} className="text-sm text-amber-800 hover:underline">Edit</Link><button type="button" aria-label={`Delete ${product.name}`} onClick={() => handleRemove(product.id, product.name)} className="text-zinc-400 hover:text-red-700"><Trash2 className="h-4 w-4" /></button></div></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : <p className="p-8 text-center text-sm text-zinc-500">No matching products.</p>}
      </div>
      <p className="mt-3 text-xs text-zinc-400">{visible.length} of {products.length} catalog products</p>
    </AdminShell>
  );
}
