"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ImagePlus, PackagePlus, Pencil, Search, Trash2, X } from "lucide-react";
import type { Product } from "@/data/product";
import { useAllProducts, useProductStore } from "@/store/product-store";

type ProductDraft = {
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  featured: boolean;
  active: boolean;
};

const emptyDraft: ProductDraft = {
  name: "",
  category: "",
  price: "",
  image: "",
  description: "",
  featured: false,
  active: true,
};

function draftFromProduct(product: Product): ProductDraft {
  return {
    name: product.name,
    category: product.category,
    price: String(product.price),
    image: product.image,
    description: product.description ?? "",
    featured: Boolean(product.featured),
    active: product.active !== false,
  };
}

function isValidImageUrl(value: string) {
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default function AdminDashboard() {
  const products = useAllProducts();
  const addProduct = useProductStore((state) => state.addProduct);
  const updateProduct = useProductStore((state) => state.updateProduct);
  const removeProduct = useProductStore((state) => state.removeProduct);
  const [query, setQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [savedMessage, setSavedMessage] = useState("");
  const categories = [...new Set(products.map((product) => product.category))];
  const visibleProducts = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return products;
    return products.filter((product) =>
      `${product.name} ${product.category}`.toLowerCase().includes(term),
    );
  }, [products, query]);
  const activeCount = products.filter((product) => product.active !== false).length;
  const featuredCount = products.filter((product) => product.featured).length;

  const openNewProduct = () => {
    setIsFormOpen(true);
    setEditingProduct(null);
    setDraft(emptyDraft);
    setFormError("");
    setSavedMessage("");
  };

  const openEditProduct = (product: Product) => {
    setIsFormOpen(true);
    setEditingProduct(product);
    setDraft(draftFromProduct(product));
    setFormError("");
    setSavedMessage("");
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
    setFormError("");
  };

  const handleSaveProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const price = Number(draft.price);

    if (!draft.name.trim() || !draft.category.trim()) {
      setFormError("Add a product name and category.");
      return;
    }
    if (!Number.isFinite(price) || price <= 0) {
      setFormError("Enter a price greater than zero.");
      return;
    }
    if (!isValidImageUrl(draft.image.trim())) {
      setFormError("Enter a valid http(s) image URL or a path beginning with /.");
      return;
    }

    const productData = {
      name: draft.name.trim(),
      category: draft.category.trim(),
      price,
      image: draft.image.trim(),
      description: draft.description.trim(),
      featured: draft.featured,
      active: draft.active,
      ...(editingProduct ? {} : { createdAt: new Date().toISOString() }),
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      setSavedMessage(`${productData.name} updated.`);
    } else {
      addProduct(productData);
      setSavedMessage(`${productData.name} added to your catalog.`);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
    setDraft(emptyDraft);
  };

  const handleRemoveProduct = (product: Product) => {
    if (window.confirm(`Remove "${product.name}" from the catalog?`)) {
      removeProduct(product.id);
      setSavedMessage(`${product.name} removed from the catalog.`);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-8 sm:px-7 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">EMIFEX / ADMIN</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">Product catalog</h1>
            <p className="mt-2 text-sm text-zinc-500">Create and manage the products shown across your storefront.</p>
          </div>
          <button
            type="button"
            onClick={openNewProduct}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-amber-700"
          >
            <PackagePlus className="h-4 w-4" aria-hidden="true" />
            Add product
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total products", value: products.length },
            { label: "Active in storefront", value: activeCount },
            { label: "Featured", value: featuredCount },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-zinc-200 bg-white p-5">
              <p className="text-sm text-zinc-500">{stat.label}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{stat.value}</p>
            </div>
          ))}
        </div>

        <section className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white">
          <div className="flex flex-col gap-4 border-b border-zinc-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-zinc-950">Products</h2>
              <p className="mt-1 text-sm text-zinc-500">Manage product details and storefront visibility.</p>
            </div>
            <label className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 sm:w-72">
              <Search className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <span className="sr-only">Search products</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products"
                className="w-full text-sm outline-none"
              />
            </label>
          </div>
          {savedMessage && (
            <p role="status" className="border-b border-emerald-100 bg-emerald-50 px-5 py-3 text-sm text-emerald-800">
              {savedMessage}
            </p>
          )}
          {visibleProducts.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Product</th>
                    <th className="px-5 py-3 font-medium">Category</th>
                    <th className="px-5 py-3 font-medium">Price</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {visibleProducts.map((product) => (
                    <tr key={product.id}>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt="" className="h-14 w-11 rounded object-cover" />
                          <div>
                            <p className="font-medium text-zinc-950">{product.name}</p>
                            {product.featured && <p className="mt-1 text-xs text-amber-700">Featured</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-sm text-zinc-600">{product.category}</td>
                      <td className="px-5 py-3 text-sm text-zinc-700">₦{product.price.toLocaleString()}</td>
                      <td className="px-5 py-3">
                        <span className={`rounded-full px-2.5 py-1 text-xs ${product.active === false ? "bg-zinc-100 text-zinc-500" : "bg-emerald-50 text-emerald-700"}`}>
                          {product.active === false ? "Hidden" : "Active"}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEditProduct(product)}
                            aria-label={`Edit ${product.name}`}
                            className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveProduct(product)}
                            aria-label={`Remove ${product.name}`}
                            className="rounded-md p-2 text-zinc-500 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="p-10 text-center text-sm text-zinc-500">No products match your search.</p>
          )}
        </section>

        <p className="mt-5 text-xs leading-5 text-zinc-500">
          Demo mode: catalog changes are stored in this browser. Connect the product repository to your API and protect this route with admin authentication before production.
        </p>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-zinc-950/50 p-4 sm:items-center">
          <section role="dialog" aria-modal="true" aria-labelledby="product-form-title" className="my-4 w-full max-w-2xl rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 sm:px-7">
              <div>
                <h2 id="product-form-title" className="text-xl font-semibold text-zinc-950">
                  {editingProduct ? "Edit product" : "Add a product"}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">Product details are shared with the storefront catalog.</p>
              </div>
              <button type="button" onClick={closeForm} aria-label="Close form" className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-5 p-5 sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-medium text-zinc-700">
                  Product name
                  <input required value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
                </label>
                <label className="text-sm font-medium text-zinc-700">
                  Category
                  <input required list="product-categories" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
                  <datalist id="product-categories">{categories.map((category) => <option key={category} value={category} />)}</datalist>
                </label>
                <label className="text-sm font-medium text-zinc-700">
                  Price (NGN)
                  <input required min="1" step="1" type="number" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
                </label>
                <label className="text-sm font-medium text-zinc-700">
                  Product image URL
                  <input required type="text" value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} placeholder="https://... or /images/..." className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
                </label>
              </div>
              <label className="block text-sm font-medium text-zinc-700">
                Description
                <textarea rows={3} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} className="mt-2 w-full resize-y rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
              </label>
              <div className="flex flex-wrap gap-5">
                <label className="flex items-center gap-2 text-sm text-zinc-700">
                  <input type="checkbox" checked={draft.featured} onChange={(event) => setDraft({ ...draft, featured: event.target.checked })} className="accent-amber-700" />
                  Feature on home page
                </label>
                <label className="flex items-center gap-2 text-sm text-zinc-700">
                  <input type="checkbox" checked={draft.active} onChange={(event) => setDraft({ ...draft, active: event.target.checked })} className="accent-amber-700" />
                  Visible in storefront
                </label>
              </div>
              {draft.image && isValidImageUrl(draft.image) ? (
                <div className="flex items-center gap-4 rounded-lg bg-zinc-50 p-3">
                  <img src={draft.image} alt="Product image preview" className="h-20 w-16 rounded object-cover" />
                  <span className="text-sm text-zinc-500">Image preview</span>
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-lg border border-dashed border-zinc-200 p-4 text-sm text-zinc-500">
                  <ImagePlus className="h-5 w-5" aria-hidden="true" />
                  Add an image URL to preview this product.
                </div>
              )}
              {formError && <p role="alert" className="text-sm text-red-700">{formError}</p>}
              <div className="flex justify-end gap-3 border-t border-zinc-100 pt-5">
                <button type="button" onClick={closeForm} className="rounded-md border border-zinc-200 px-4 py-2.5 text-sm text-zinc-700 hover:bg-zinc-50">Cancel</button>
                <button type="submit" className="rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-amber-700">
                  {editingProduct ? "Save changes" : "Add to catalog"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
