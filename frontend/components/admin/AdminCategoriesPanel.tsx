"use client";

import { useMemo, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useEcommerceStore } from "@/store/ecommerce-store";

export default function AdminCategoriesPanel() {
  const categories = useEcommerceStore((state) => state.categories);
  const products = useEcommerceStore((state) => state.products);
  const addCategory = useEcommerceStore((state) => state.addCategory);
  const updateCategory = useEcommerceStore((state) => state.updateCategory);
  const removeCategory = useEcommerceStore((state) => state.removeCategory);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const counts = useMemo(() => new Map(categories.map((category) => [category.id, products.filter((product) => product.category === category.name).length])), [categories, products]);

  const createCategory = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const created = addCategory(name, description);
    if (!created) {
      setError("Enter a category name that is not already in use.");
      return;
    }
    setName("");
    setDescription("");
    setError("");
  };

  return (
    <AdminShell title="Categories" description="Manage product categories used by the catalog and product editor.">
      <form onSubmit={createCategory} className="mb-5 grid gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:grid-cols-[1fr_2fr_auto]">
        <input required value={name} onChange={(event) => setName(event.target.value)} aria-label="New category name" placeholder="Category name" className="rounded-md border border-zinc-200 px-3 py-2 text-sm" />
        <input value={description} onChange={(event) => setDescription(event.target.value)} aria-label="New category description" placeholder="Short description (optional)" className="rounded-md border border-zinc-200 px-3 py-2 text-sm" />
        <button type="submit" className="rounded-md bg-zinc-900 px-4 py-2 text-sm text-white">Add category</button>
        {error && <p role="alert" className="text-xs text-red-700 sm:col-span-3">{error}</p>}
      </form>
      <div className="space-y-3">{categories.map((category) => <CategoryRow key={category.id} category={category} productCount={counts.get(category.id) ?? 0} onSave={updateCategory} onDelete={removeCategory} />)}</div>
    </AdminShell>
  );
}

function CategoryRow({ category, productCount, onSave, onDelete }: {
  category: { id: string; name: string; description: string };
  productCount: number;
  onSave: (id: string, name: string, description: string) => boolean;
  onDelete: (id: string) => void;
}) {
  const [name, setName] = useState(category.name);
  const [description, setDescription] = useState(category.description);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  return (
    <article className="grid gap-3 rounded-xl border border-zinc-200 bg-white p-4 md:grid-cols-[1fr_2fr_auto] md:items-center">
      <div><p className="font-medium">{category.name}</p><p className="mt-1 text-xs text-zinc-400">{productCount} product{productCount === 1 ? "" : "s"}</p></div>
      {editing ? <div className="space-y-2"><input value={name} onChange={(event) => setName(event.target.value)} aria-label={`Name for ${category.name}`} className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm" /><input value={description} onChange={(event) => setDescription(event.target.value)} aria-label={`Description for ${category.name}`} className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm" />{error && <p role="alert" className="text-xs text-red-700">{error}</p>}</div> : <p className="text-sm text-zinc-500">{category.description || "No description"}</p>}
      <div className="flex items-center gap-2">
        {editing ? <button type="button" onClick={() => { if (!onSave(category.id, name, description)) { setError("Enter a unique category name."); return; } setError(""); setEditing(false); }} className="text-sm text-amber-800">Save</button> : <button type="button" onClick={() => setEditing(true)} className="text-sm text-amber-800">Edit</button>}
        <button type="button" disabled={productCount > 0} title={productCount > 0 ? "Move or remove products from this category first" : "Delete category"} onClick={() => onDelete(category.id)} className="text-sm text-red-700 disabled:cursor-not-allowed disabled:opacity-40">Delete</button>
      </div>
    </article>
  );
}
