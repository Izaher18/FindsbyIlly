"use client";
import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/data/products";
import { Photo } from "../ui/photo";

export function Gallery({ product: p }: { product: Product }) {
  const [active, setActive] = useState(0);
  const images = [p.image, ...p.additionalImages];
  return (
    <div>
      <Photo
        className="aspect-square"
        priority
        linked={false}
        data={{ ...p, image: images[active], title: p.name, path: `/products/${p.slug}` }}
        alt={`${p.illustration && !active ? "Editorial illustration for " : ""}${p.name}${active ? `, view ${active + 1}` : ""}`}
        sizes="(max-width:760px) 90vw, 44vw"
      />
      {p.illustration && active === 0 && (
        <p className="fine-print text-center">
          Editorial illustration, not a product photo. See Amazon for the exact design, color and
          contents.
        </p>
      )}
      {images.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((image, i) => (
            <button
              key={image}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className="overflow-hidden rounded-md border border-transparent aria-pressed:border-forest"
              aria-label={`Show photo ${i + 1}`}
            >
              <Image className="size-20 object-cover" src={image} alt="" width={80} height={80} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
