import { Link } from "@tanstack/react-router";
import { Heart, Eye, X, Mail } from "lucide-react";
import { useState } from "react";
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
  const [quickView, setQuickView] = useState(false);
  const hoverImage = product.gallery[1] ?? product.gallery[0];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-4/3 overflow-hidden bg-accent">
        <img
          src={product.gallery[0]}
          alt={product.name}
          loading="lazy"
          width={1024}
          height={768}
          className="h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
        />
        <img
          src={hoverImage}
          alt=""
          loading="lazy"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <WishlistButton slug={product.slug} className="h-9 w-9 shadow-soft" />
          <button
            type="button"
            onClick={() => setQuickView(true)}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-primary shadow-soft transition-colors hover:bg-accent"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-primary-foreground">
          {product.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{product.material}</p>
        <h3 className="mt-2 text-base font-semibold text-foreground">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{product.summary}</p>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="text-xs font-medium text-muted-foreground">{product.id}</span>
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="text-sm font-semibold text-primary hover:underline"
          >
            View details →
          </Link>
        </div>
      </div>

      {quickView ? (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} quick view`}
          onClick={() => setQuickView(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl bg-card p-6 shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickView(false)}
              aria-label="Close quick view"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary hover:bg-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="grid gap-6 md:grid-cols-2">
              <img
                src={product.gallery[0]}
                alt={product.name}
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <div>
                <p className="eyebrow">{product.category}</p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">{product.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{product.description}</p>
                <dl className="mt-5 space-y-2 text-sm">
                  {product.specs.slice(0, 4).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-border pb-2">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="font-medium text-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Link
                    to="/contact"
                    className="rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground"
                  >
                    Request Quote
                  </Link>
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-primary"
                  >
                    Full details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function EnquiryActions({ slug }: { slug: string }) {
  const { has, toggle } = useWishlist();
  const active = has(slug);
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-soft transition-colors hover:bg-primary"
      >
        Request Quote
      </Link>
      <Link
        to="/contact"
        className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-accent"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        Contact Sales
      </Link>
      <button
        type="button"
        onClick={() => toggle(slug)}
        aria-pressed={active}
        className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors ${
          active ? "border-secondary bg-secondary text-secondary-foreground" : "border-border text-primary hover:bg-accent"
        }`}
      >
        <Heart className={`h-4 w-4 ${active ? "fill-current" : ""}`} aria-hidden="true" />
        {active ? "In Wishlist" : "Add to Wishlist"}
      </button>
    </div>
  );
}
