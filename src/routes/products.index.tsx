import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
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
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <FilterChip label="All Products" value="all" active={active} onSelect={setActive} />
            {categories.map((c) => (
              <FilterChip key={c.slug} label={c.name} value={c.slug} active={active} onSelect={setActive} />
            ))}
          </div>
          <label className="relative md:w-72">
            <span className="sr-only">Search products</span>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="w-full rounded-full border border-border bg-background py-2.5 pl-11 pr-4 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-ring/30"
            />
          </label>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        on ? "bg-primary text-primary-foreground" : "border border-border text-primary hover:bg-accent"
      }`}
    >
      {label}
    </button>
  );
}
