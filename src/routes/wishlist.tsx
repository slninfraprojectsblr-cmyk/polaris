import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/Sections";
import { ProductCard } from "@/components/product/ProductCard";
import { allProducts } from "@/lib/catalog";
import { useWishlist } from "@/hooks/useWishlist";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "My Wishlist | Polaris Global Store Corp." },
      {
        name: "description",
        content: "Products you have shortlisted from the Polaris catalogue, ready to send as a quotation request.",
      },
      { property: "og:title", content: "My Wishlist | Polaris Global Store Corp." },
      { property: "og:description", content: "Shortlist Polaris display products and request a quotation." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { items, clear } = useWishlist();
  const products = allProducts.filter((p) => items.includes(p.slug));

  return (
    <>
      <PageHero
        eyebrow="Wishlist"
        title="Your shortlisted products"
        copy="Save the items you need, then send the list to our sales team for a consolidated quotation."
        image="/images/banner-risers.png"
      />

      <section className="shell mt-16 mb-24">
        {products.length === 0 ? (
          <div className="rounded-3xl border border-border bg-surface p-14 text-center">
            <p className="text-muted-foreground">Your wishlist is empty.</p>
            <Link
              to="/products"
              className="mt-6 inline-flex rounded-full bg-secondary px-7 py-3 text-sm font-semibold text-secondary-foreground"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">{products.length} product(s) shortlisted</p>
              <div className="flex gap-3">
                <Link
                  to="/contact"
                  className="rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground"
                >
                  Request Quote
                </Link>
                <button
                  type="button"
                  onClick={clear}
                  className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-primary hover:bg-accent"
                >
                  Clear wishlist
                </button>
              </div>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
