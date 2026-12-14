"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/product";
import Button from "../../Button/Button";
import { useCartStore } from "@/store/cart-store";

export default function ProductCard(product: Product) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [feedback, setFeedback] = useState<"added" | "unavailable" | null>(
    null,
  );
  const available = (product.stock ?? 0) > 0;
  const price = product.discountPrice ?? product.price;

  const handleAddToCart = () => {
    const added = addToCart(
      product.id,
      product.name,
      price,
      1,
      product.image,
    );
    setFeedback(added ? "added" : "unavailable");
  };

  return (
    <article className="group min-w-0 bg-brand-ivory p-3 text-brand-charcoal sm:p-4">
      <Link
        href={`/shop/${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative block aspect-[4/5] overflow-hidden bg-brand-beige focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b42]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 23vw"
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
        />
        {!available && (
          <span className="absolute left-3 top-3 bg-brand-ivory px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-brand-charcoal">
            Sold out
          </span>
        )}
      </Link>

      <div className="pt-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-[#746b5f]">
          {product.category}
        </p>
        <div className="mt-2 flex min-h-12 items-start justify-between gap-2">
          <Link
            href={`/shop/${product.id}`}
            className="text-sm font-medium leading-5 text-brand-charcoal transition-colors hover:text-[#8a6b42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a6b42] sm:text-base"
          >
            {product.name}
          </Link>
          <span className="shrink-0 text-xs tabular-nums text-[#4f4941] sm:text-sm">
            ₦{price.toLocaleString()}
          </span>
        </div>
        <Button
          type="button"
          className="mt-3 w-full"
          disabled={!available}
          onClick={handleAddToCart}
        >
          {!available
            ? "Sold out"
            : feedback === "added"
              ? "Added to bag"
              : "Add to bag"}
        </Button>
        {feedback === "unavailable" && (
          <p role="status" className="mt-2 text-xs text-[#8b3d2c]">
            This piece is no longer available.
          </p>
        )}
        {feedback === "added" && (
          <p role="status" className="mt-2 text-xs text-[#4f4941]">
            Added to your bag.
          </p>
        )}
      </div>
    </article>
  );
}
