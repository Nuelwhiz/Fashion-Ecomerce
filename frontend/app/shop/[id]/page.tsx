"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart-store";
import { useProductCatalog } from "@/store/product-store";
import { useWishlistProductIds, useWishlistStore } from "@/store/wishlist-store";
import { Heart } from "lucide-react";
import { useEcommerceStore } from "@/store/ecommerce-store";


export default function ProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selection, setSelection] = useState({ productId: Number(params.id), image: "", size: "", color: "" });
  const [cartError, setCartError] = useState("");

  const addToCart = useCartStore((state) => state.addToCart);
  const hydrated = useEcommerceStore((state) => state.hasHydrated);
  const trackProductView = useEcommerceStore((state) => state.trackProductView);
  const wishlistIds = useWishlistProductIds();
  const toggleWishlist = useWishlistStore((state) => state.toggleProduct);
  const products = useProductCatalog();

  const product = products.find(
    (item) => item.id === Number(params.id)
  );
  const productId = product?.id;

  useEffect(() => {
    if (hydrated && productId !== undefined) trackProductView(productId);
  }, [hydrated, productId, trackProductView]);

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-6">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#B08D57]">
            Emifex
          </p>

          <h1 className="mt-4 text-2xl font-semibold text-zinc-950">
            Product not found
          </h1>

          <button
            type="button"
            onClick={() => router.push("/shop")}
            className="mt-6 rounded-lg bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-[#B08D57]"
          >
            Back to Shop
          </button>
        </div>
      </main>
    );
  }

  const images = product.images?.length ? product.images : [product.image];
  const price = product.discountPrice ?? product.price;
  const currentSelection = selection.productId === product.id ? selection : { productId: product.id, image: "", size: "", color: "" };
  const selectedImage = currentSelection.image;
  const activeSize = currentSelection.size || product.sizes?.[0] || "";
  const activeColor = currentSelection.color || product.colors?.[0] || "";

  const handleAddToCart = () => {
    setCartError("");
    const added = addToCart(
      product.id,
      product.name,
      product.discountPrice ?? product.price,
      quantity,
      product.image,
      activeSize || undefined,
      activeColor || undefined,
    );
    if (added) setAddedToCart(true);
    else setCartError(`Only ${product.stock ?? 0} item(s) are currently available.`);
  };

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-10 sm:px-6 sm:py-12 md:grid-cols-2 md:gap-12 lg:px-8 lg:py-16">
        {/* Product Image */}
        <div>
          <div className="overflow-hidden rounded-2xl bg-zinc-100">
            <img
              src={selectedImage || images[0]}
              alt={product.name}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          {images.length > 1 && <div className="mt-3 flex gap-3 overflow-x-auto">{images.map((image, index) => <button key={`${image}-${index}`} type="button" aria-label={`View product image ${index + 1}`} onClick={() => setSelection({ ...currentSelection, image })} className={`h-20 w-16 shrink-0 overflow-hidden rounded border ${selectedImage === image ? "border-amber-700" : "border-transparent"}`}><img src={image} alt="" className="h-full w-full object-cover" /></button>)}</div>}
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          {/* Category */}
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#B08D57]">
            {product.category}
          </p>

          {/* Product Name */}
          <h1 className="mt-4 text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
            {product.name}
          </h1>
          {product.description && <p className="mt-4 max-w-xl leading-7 text-zinc-600">{product.description}</p>}

          {/* Price */}
          <p className="mt-6 text-xl font-medium text-zinc-900 sm:text-2xl">₦{price.toLocaleString()}{product.discountPrice && <del className="ml-3 text-base font-normal text-zinc-400">₦{product.price.toLocaleString()}</del>}</p>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={wishlistIds.includes(product.id)}
            className="mt-4 inline-flex w-fit items-center gap-2 text-sm text-zinc-600 transition hover:text-rose-700"
          >
            <Heart
              className={`h-4 w-4 ${wishlistIds.includes(product.id) ? "fill-rose-600 text-rose-600" : ""}`}
              aria-hidden="true"
            />
            {wishlistIds.includes(product.id) ? "Saved to wishlist" : "Add to wishlist"}
          </button>

          <div className="my-8 border-t border-zinc-200" />

          {Boolean(product.sizes?.length) && <fieldset className="mt-4"><legend className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-700">Size</legend><div className="flex flex-wrap gap-2">{product.sizes?.map((size) => <button key={size} type="button" aria-pressed={activeSize === size} onClick={() => setSelection({ ...currentSelection, size })} className={`rounded-md border px-4 py-2 text-sm ${activeSize === size ? "border-zinc-950 bg-zinc-950 text-white" : "border-zinc-300 bg-white"}`}>{size}</button>)}</div></fieldset>}
          {Boolean(product.colors?.length) && <fieldset className="mt-5"><legend className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-700">Color</legend><div className="flex flex-wrap gap-2">{product.colors?.map((color) => <button key={color} type="button" aria-pressed={activeColor === color} onClick={() => setSelection({ ...currentSelection, color })} className={`rounded-md border px-4 py-2 text-sm ${activeColor === color ? "border-zinc-950 bg-zinc-950 text-white" : "border-zinc-300 bg-white"}`}>{color}</button>)}</div></fieldset>}

          {/* Quantity */}
          <div className="mt-4">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-zinc-700">
              Quantity
            </p>

            <div className="flex w-fit items-center overflow-hidden rounded-lg border border-zinc-300 bg-white">
              {/* Minus */}
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) =>
                    Math.max(1, current - 1)
                  )
                }
                className="px-5 py-3 text-xl text-zinc-700 transition hover:bg-[#f6f0e5] hover:text-[#B08D57]"
                aria-label="Decrease quantity"
              >
                −
              </button>

              {/* Quantity */}
              <span className="min-w-[55px] text-center text-sm font-medium text-zinc-950">
                {quantity}
              </span>

              {/* Plus */}
              <button
                type="button"
                onClick={() => setQuantity((current) => Math.min(product.stock ?? 0, current + 1))}
                disabled={quantity >= (product.stock ?? 0)}
                className="px-5 py-3 text-xl text-zinc-700 transition hover:bg-[#f6f0e5] hover:text-[#B08D57]"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={(product.stock ?? 0) < 1}
            className="mt-8 w-full rounded-lg bg-[#B08D57] px-6 py-4 text-sm font-medium uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-[#967442]"
          >
            {(product.stock ?? 0) < 1 ? "Out of Stock" : addedToCart ? "Added to Cart" : "Add to Cart"}
          </button>
          {cartError && <p role="alert" className="mt-3 text-sm text-red-700">{cartError}</p>}
          {addedToCart && (
            <button
              type="button"
              onClick={() => router.push("/cart")}
              className="mt-4 text-sm text-[#967442] underline underline-offset-4"
            >
              View your cart
            </button>
          )}

          {/* Continue Shopping */}
          <button
            type="button"
            onClick={() => router.push("/shop")}
            className="mt-5 text-center text-sm text-zinc-500 transition hover:text-[#B08D57]"
          >
            ← Continue Shopping
          </button>
        </div>
      </section>
    </main>
  );
}