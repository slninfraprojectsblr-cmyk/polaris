import { useRef, useState } from "react";
import { X } from "lucide-react";
import type { Product } from "@/lib/catalog";

export function ProductGallery({ product }: { product: Pick<Product, "name" | "gallery"> }) {
  const [image, setImage] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const images = [...new Set(product.gallery.filter(Boolean))];

  return (
    <div>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Enlarge image of ${product.name}`}
        className="block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <img src={images[image]} alt={product.name} width={1024} height={1024} className="aspect-square w-full object-contain" />
      </button>
      {images.length > 1 ? (
        <div role="group" aria-label="Product images" className="mt-3 flex flex-wrap justify-center gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setImage(i)}
              aria-label={`View image ${i + 1}`}
              aria-pressed={i === image}
              className={`h-12 w-12 overflow-hidden rounded-lg border-2 transition-colors ${
                i === image ? "border-secondary" : "border-border"
              }`}
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      ) : null}
      <p className="mt-2 text-center text-xs text-muted-foreground">Click image to enlarge</p>
      <dialog
        ref={dialogRef}
        aria-label={`${product.name} enlarged image`}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        className="m-auto max-h-[90vh] max-w-[92vw] overflow-auto rounded-2xl border border-border bg-white p-3 backdrop:bg-black/60"
      >
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close enlarged image"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-primary"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <img src={images[image]} alt={product.name} className="max-h-[82vh] max-w-full object-contain" />
      </dialog>
    </div>
  );
}
