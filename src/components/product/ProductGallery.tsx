import { useState } from "react";
import type { Product } from "@/lib/catalog";

export function ProductGallery({ product }: { product: Pick<Product, "name" | "gallery"> }) {
  const [image, setImage] = useState(0);
  const images = [...new Set(product.gallery.filter(Boolean))];

  return (
    <div>
      <div className="overflow-hidden rounded-3xl border border-border bg-accent shadow-soft">
        <img
          src={images[image]}
          alt={product.name}
          width={1024}
          height={1024}
          className="aspect-square w-full object-cover"
        />
      </div>
      {images.length > 1 ? (
        <div role="group" aria-label="Product images" className="mt-4 flex flex-wrap gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setImage(i)}
              aria-label={`View image ${i + 1}`}
              aria-pressed={i === image}
              className={`h-20 w-20 overflow-hidden rounded-2xl border-2 transition-colors ${
                i === image ? "border-secondary" : "border-border"
              }`}
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
