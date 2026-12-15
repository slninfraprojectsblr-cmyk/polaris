import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PageHero } from "@/components/layout/Sections";
import { CustomSolutionsBanner } from "@/components/product/CustomSolutionsBanner";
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

      <section id="product-catalogue" className="shell mt-12 scroll-mt-32">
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
            <div className="flex gap-3 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible">
              <FilterOption label="All Products" image="/images/all-products-icon.png" value="all" active={active} onSelect={setActive} />
              {categories.map((c) => (
                <FilterOption key={c.slug} label={c.name} image={c.banner} value={c.slug} active={active} onSelect={setActive} />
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

      <CustomSolutionsBanner />
    </>
  );
}

function FilterOption({
  label,
  image,
  value,
  active,
  onSelect,
}: {
  label: string;
  image: string;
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
      aria-label={label}
      title={label}
      className={`flex aspect-square w-16 shrink-0 items-center justify-center rounded-xl border-2 bg-background transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-20 md:aspect-auto md:w-auto md:rounded-full md:border md:px-4 md:py-2 md:text-sm md:font-semibold ${
        on ? "border-primary md:bg-primary md:text-primary-foreground" : "border-border hover:border-secondary md:text-primary md:hover:bg-accent"
      }`}
    >
      <img
        src={image}
        alt=""
        className="h-full w-full rounded-lg object-contain md:hidden"
      />
      <span className="hidden whitespace-nowrap md:inline">{label}</span>
    </button>
  );
}
