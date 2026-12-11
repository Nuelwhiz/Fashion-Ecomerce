"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { Product } from "@/data/product";
import { useEcommerceStore } from "@/store/ecommerce-store";

function isValidImage(value: string) {
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function ProductEditor({ product }: { product?: Product }) {
  const router = useRouter();
  const categories = useEcommerceStore((state) => state.categories);
  const addProduct = useEcommerceStore((state) => state.addProduct);
  const updateProduct = useEcommerceStore((state) => state.updateProduct);
  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState(product?.category ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(String(product?.price ?? ""));
  const [discountPrice, setDiscountPrice] = useState(String(product?.discountPrice ?? ""));
  const [imagesText, setImagesText] = useState((product?.images?.length ? product.images : product?.image ? [product.image] : []).join("\n"));
  const [sizesText, setSizesText] = useState((product?.sizes ?? []).join(", "));
  const [colorsText, setColorsText] = useState((product?.colors ?? []).join(", "));
  const [stock, setStock] = useState(String(product?.stock ?? 1));
  const [sku, setSku] = useState(product?.sku ?? "");
  const [featured, setFeatured] = useState(Boolean(product?.featured));
  const [published, setPublished] = useState(product?.published !== false && product?.active !== false);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const imageList = imagesText.split(/\r?\n/).map((value) => value.trim()).filter(Boolean);
    const parsedPrice = Number(price);
    const parsedDiscount = discountPrice ? Number(discountPrice) : undefined;
    const parsedStock = Number(stock);

    if (!name.trim() || !category.trim() || !description.trim()) {
      setError("Enter a product name, category, and description.");
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError("Enter a regular price greater than zero.");
      return;
    }
    if (parsedDiscount !== undefined && (!Number.isFinite(parsedDiscount) || parsedDiscount <= 0 || parsedDiscount >= parsedPrice)) {
      setError("The discounted price must be greater than zero and lower than the regular price.");
      return;
    }
    if (!imageList.length || imageList.some((image) => !isValidImage(image))) {
      setError("Provide at least one valid http(s) image URL or public path.");
      return;
    }
    if (!Number.isInteger(parsedStock) || parsedStock < 0) {
      setError("Stock must be a whole number equal to or above zero.");
      return;
    }

    const productData = {
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      price: parsedPrice,
      discountPrice: parsedDiscount,
      images: imageList,
      image: imageList[0],
      sizes: sizesText.split(",").map((value) => value.trim()).filter(Boolean),
      colors: colorsText.split(",").map((value) => value.trim()).filter(Boolean),
      stock: parsedStock,
      sku: sku.trim(),
      featured,
      published,
      active: published,
      createdAt: product?.createdAt ?? new Date().toISOString(),
    };

    if (product) updateProduct(product.id, productData);
    else addProduct(productData);
    router.push("/admin/products");
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-zinc-200 bg-white">
      <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
        <label className="text-sm font-medium text-zinc-700">Product name
          <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
        </label>
        <label className="text-sm font-medium text-zinc-700">Category
          <input required list="category-options" value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
          <datalist id="category-options">{categories.map((item) => <option key={item.id} value={item.name} />)}</datalist>
        </label>
        <label className="text-sm font-medium text-zinc-700">Regular price (NGN)
          <input required min="1" step="1" type="number" value={price} onChange={(event) => setPrice(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
        </label>
        <label className="text-sm font-medium text-zinc-700">Discounted price (optional)
          <input min="1" step="1" type="number" value={discountPrice} onChange={(event) => setDiscountPrice(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
        </label>
        <label className="text-sm font-medium text-zinc-700">Stock quantity
          <input required min="0" step="1" type="number" value={stock} onChange={(event) => setStock(event.target.value)} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
        </label>
        <label className="text-sm font-medium text-zinc-700">SKU
          <input value={sku} onChange={(event) => setSku(event.target.value)} placeholder="EMF-001" className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
        </label>
        <label className="text-sm font-medium text-zinc-700 sm:col-span-2">Description
          <textarea required rows={4} value={description} onChange={(event) => setDescription(event.target.value)} className="mt-2 w-full resize-y rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
        </label>
        <label className="text-sm font-medium text-zinc-700 sm:col-span-2">Product image URLs or public paths
          <textarea required rows={3} value={imagesText} onChange={(event) => setImagesText(event.target.value)} placeholder="One image URL or /public path per line" className="mt-2 w-full resize-y rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
          <span className="mt-1 block text-xs font-normal text-zinc-400">Add one image per line. Use full image URLs or public paths such as /images/product.jpg; the first is the catalog cover.</span>
        </label>
        <label className="text-sm font-medium text-zinc-700">Available sizes
          <input value={sizesText} onChange={(event) => setSizesText(event.target.value)} placeholder="S, M, L, XL" className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
        </label>
        <label className="text-sm font-medium text-zinc-700">Available colors
          <input value={colorsText} onChange={(event) => setColorsText(event.target.value)} placeholder="Ivory, Navy, Black" className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
        </label>
        <div className="flex flex-wrap gap-5 sm:col-span-2">
          <label className="flex items-center gap-2 text-sm text-zinc-700"><input type="checkbox" checked={featured} onChange={(event) => setFeatured(event.target.checked)} className="accent-amber-700" />Featured product</label>
          <label className="flex items-center gap-2 text-sm text-zinc-700"><input type="checkbox" checked={published} onChange={(event) => setPublished(event.target.checked)} className="accent-amber-700" />Published in storefront</label>
        </div>
        {error && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
      </div>
      <div className="flex justify-end gap-3 border-t border-zinc-100 p-5 sm:px-7">
        <Link href="/admin/products" className="rounded-md border border-zinc-200 px-4 py-2.5 text-sm text-zinc-700 hover:bg-zinc-50">Cancel</Link>
        <button type="submit" className="rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-amber-700">{product ? "Save product" : "Create product"}</button>
      </div>
    </form>
  );
}
