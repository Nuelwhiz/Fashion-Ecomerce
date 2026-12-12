"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Product } from "@/data/product";
import { useEcommerceStore } from "@/store/ecommerce-store";

const maxImageCount = 5;
const maxSourceFileSize = 12 * 1024 * 1024;
const maxImageDimension = 1600;

async function fileToProductImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error(`${file.name} is not an image file.`);
  }
  if (file.size > maxSourceFileSize) {
    throw new Error(`${file.name} is larger than 12 MB.`);
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error(`Unable to read ${file.name}.`));
      image.src = objectUrl;
    });

    const scale = Math.min(1, maxImageDimension / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser could not process this image.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.82),
    );
    if (!blob) throw new Error(`Unable to process ${file.name}.`);

    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () =>
        typeof reader.result === "string"
          ? resolve(reader.result)
          : reject(new Error(`Unable to save ${file.name}.`));
      reader.onerror = () => reject(new Error(`Unable to save ${file.name}.`));
      reader.readAsDataURL(blob);
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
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
  const [images, setImages] = useState<string[]>(
    product?.images?.length ? product.images : product?.image ? [product.image] : [],
  );
  const [sizesText, setSizesText] = useState((product?.sizes ?? []).join(", "));
  const [colorsText, setColorsText] = useState((product?.colors ?? []).join(", "));
  const [stock, setStock] = useState(String(product?.stock ?? 1));
  const [sku, setSku] = useState(product?.sku ?? "");
  const [featured, setFeatured] = useState(Boolean(product?.featured));
  const [published, setPublished] = useState(product?.published !== false && product?.active !== false);
  const [error, setError] = useState("");
  const [isProcessingImages, setIsProcessingImages] = useState(false);

  const handleImageSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    if (images.length + files.length > maxImageCount) {
      setError(`You can add up to ${maxImageCount} product images.`);
      return;
    }

    setError("");
    setIsProcessingImages(true);
    try {
      const newImages = await Promise.all(files.map(fileToProductImage));
      setImages((current) => [...current, ...newImages]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The selected images could not be processed.");
    } finally {
      setIsProcessingImages(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (isProcessingImages) {
      setError("Wait for image processing to finish before saving.");
      return;
    }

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
    if (!images.length) {
      setError("Choose at least one product image from your files.");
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
      images,
      image: images[0],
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
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-zinc-700" htmlFor="product-images">
            Product images
          </label>
          <input
            id="product-images"
            type="file"
            accept="image/*"
            multiple
            disabled={isProcessingImages || images.length >= maxImageCount}
            onChange={handleImageSelection}
            className="mt-2 block w-full min-w-0 rounded-md border border-zinc-200 p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-amber-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-amber-900 hover:file:bg-amber-100 disabled:opacity-50"
          />
          <p className="mt-1 text-xs text-zinc-500">
            Select up to {maxImageCount} image files. Images are resized for this browser demo; the first image is the catalog cover.
          </p>
          {isProcessingImages && <p role="status" className="mt-2 text-xs text-amber-800">Processing selected images…</p>}
          {images.length > 0 && (
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {images.map((image, index) => (
                <li key={`${image.slice(0, 48)}-${index}`} className="relative aspect-3/4 overflow-hidden rounded-md bg-zinc-100">
                  <img src={image} alt={`Product image preview ${index + 1}`} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImages((current) => current.filter((_, imageIndex) => imageIndex !== index))}
                    aria-label={`Remove product image ${index + 1}`}
                    className="absolute right-2 top-2 rounded-md bg-white/95 px-2 py-1 text-xs text-red-700 shadow hover:bg-white"
                  >
                    Remove
                  </button>
                  {index === 0 && <span className="absolute bottom-2 left-2 rounded bg-white/95 px-2 py-1 text-xs text-zinc-700">Cover</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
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
      <div className="flex flex-col-reverse gap-3 border-t border-zinc-100 p-5 sm:flex-row sm:justify-end sm:px-7">
        <Link href="/admin/products" className="rounded-md border border-zinc-200 px-4 py-2.5 text-center text-sm text-zinc-700 hover:bg-zinc-50">Cancel</Link>
        <button type="submit" disabled={isProcessingImages} className="rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-amber-700 disabled:cursor-wait disabled:opacity-60">{product ? "Save product" : "Create product"}</button>
      </div>
    </form>
  );
}
