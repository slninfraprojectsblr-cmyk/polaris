import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { useWishlist } from "@/hooks/useWishlist";

export function WishlistButton({ slug, className = "" }: { slug: string; className?: string }) {
  const { has, toggle } = useWishlist();
  const active = has(slug);
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`inline-flex items-center justify-center rounded-full border transition-colors ${
        active
          ? "border-secondary bg-secondary text-secondary-foreground"
          : "border-border bg-background text-primary hover:bg-accent"
      } ${className}`}
    >
      <Heart className={`h-4 w-4 ${active ? "fill-current" : ""}`} aria-hidden="true" />
    </button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift sm:rounded-3xl">
      <div className="relative bg-surface">
        <img
          src={product.gallery[0]}
          alt={product.name}
          loading="lazy"
          className="block h-auto w-full"
        />
        <WishlistButton
          slug={product.slug}
          className="absolute right-2 top-2 z-20 h-9 w-9 bg-background shadow-soft sm:right-3 sm:top-3"
        />
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-xs font-medium text-muted-foreground">SKU: {product.id}</p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-secondary">{product.category}</p>
        <h3 className="mt-1 text-sm font-semibold text-foreground sm:text-base">
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring sm:after:rounded-3xl"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-xs text-muted-foreground sm:text-sm">{product.summary}</p>
      </div>
    </article>
  );
}

export function EnquiryActions({ slug }: { slug: string }) {
  const { has, toggle } = useWishlist();
  const active = has(slug);
  return (
    <div className="grid grid-cols-2 gap-2">
      <Link
        to="/contact"
        className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-primary"
      >
        <img src="/images/product-details/request-quote.svg" alt="" className="h-5 w-5" />
        Request Quote
      </Link>
      <Link
        to="/contact"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-2 py-2 text-sm font-semibold text-primary transition-colors hover:bg-accent"
      >
        <img src="/images/product-details/contact-sales.svg" alt="" className="h-4 w-4" />
        Contact Sales
      </Link>
      <button
        type="button"
        onClick={() => toggle(slug)}
        aria-pressed={active}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-2 py-2 text-sm font-semibold transition-colors ${
          active ? "border-secondary bg-secondary text-secondary-foreground" : "border-border text-primary hover:bg-accent"
        }`}
      >
        <img src="/images/product-details/wishlist.svg" alt="" className={`h-4 w-4 ${active ? "brightness-0 invert" : ""}`} />
        {active ? "In Wishlist" : "Add to Wishlist"}
      </button>
    </div>
  );
}
