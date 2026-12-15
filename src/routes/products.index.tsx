import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CTASection, PageHero } from "@/components/layout/Sections";
import { ProductCard } from "@/components/product/ProductCard";
import { allProducts, categories } from "@/lib/catalog";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products | Acrylic Displays, Pushers & Accessories | Polaris" },
      {
        name: "description",
        content:
          "Browse the Polaris catalogue by product family: acrylic display risers, retail display accessories and spiral spring shelf pushers.",
      },
      { property: "og:title", content: "Products | Polaris Global Store Corp." },
      {
        property: "og:description",
        content: "Commercial retail display products organized by family for B2B enquiry.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProducts.filter(
      (p) =>
        (active === "all" || p.categorySlug === active) &&
        (q === "" ||
          p.name.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)),
    );
  }, [active, query]);

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Retail display catalogue by product family"
        copy="Filter by category, search by material or type, and review the product family that best matches your retail program."
        image="/images/banner-accessories.jpg"
      />

      <section className="shell mt-12">
        <div className="rounded-3xl border border-border bg-card p-4 shadow-soft sm:p-6">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products by name, material or code…"
              className="h-14 w-full rounded-2xl border border-border bg-background pl-12 pr-12 text-base outline-none focus:border-secondary focus:ring-2 focus:ring-ring/30 [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={(e) => {
                  const input = e.currentTarget.parentElement?.querySelector("input");
                  setQuery("");
                  input?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <fieldset className="mt-5 min-w-0">
            <legend className="mb-3 text-sm font-semibold text-foreground">Filter by category</legend>
            <div className="flex gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:overflow-visible">
              <FilterChip label="All Products" value="all" active={active} onSelect={setActive} />
              {categories.map((c) => (
                <FilterChip key={c.slug} label={c.name} value={c.slug} active={active} onSelect={setActive} />
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        {results.length === 0 ? (
          <p className="mt-12 rounded-3xl border border-border bg-surface p-10 text-center text-muted-foreground">
            No products match that search. Try another material, type or category.
          </p>
        ) : null}
      </section>

      <CTASection />
    </>
  );
}

function FilterChip({
  label,
  value,
  active,
  onSelect,
}: {
  label: string;
  value: string;
  active: string;
  onSelect: (v: string) => void;
}) {
  const on = active === value;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      aria-pressed={on}
      className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        on ? "bg-primary text-primary-foreground" : "border border-border text-primary hover:bg-accent"
      }`}
    >
      {label}
    </button>
  );
}
