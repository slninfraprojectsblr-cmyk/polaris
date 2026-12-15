import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CTASection, SectionHeading } from "@/components/layout/Sections";
import { EnquiryActions, ProductCard } from "@/components/product/ProductCard";
import { getProduct, relatedProducts, type Product } from "@/lib/catalog";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product, related: relatedProducts(product) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product unavailable | Polaris" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    return {
      meta: [
        { title: `${product.name} | ${product.category} | Polaris` },
        { name: "description", content: product.summary.slice(0, 155) },
        { property: "og:title", content: `${product.name} | Polaris Global Store Corp.` },
        { property: "og:description", content: product.summary.slice(0, 155) },
      ],
    };
  },
  component: ProductPage,
});

function ProductGallery({ product }: { product: Product }) {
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
        <div className="mt-4 flex flex-wrap gap-3">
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

function ProductPage() {
  const { product, related } = Route.useLoaderData();

  return (
    <>
      <div className="shell pt-10">
        <nav className="text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link to="/products" className="hover:text-primary">
            Products
          </Link>
          <span className="mx-2">/</span>
          <Link
            to="/products/$category"
            params={{ category: product.categorySlug }}
            className="hover:text-primary"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <section className="shell mt-8 grid gap-12 lg:grid-cols-2">
        <ProductGallery key={product.slug} product={product} />

        <div>
          <p className="eyebrow">{product.category}</p>
          <h1 className="mt-3 text-3xl font-semibold text-foreground md:text-4xl">{product.name}</h1>
          <p className="mt-4 text-muted-foreground">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-accent p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Material</dt>
              <dd className="mt-1 font-semibold text-primary">{product.material}</dd>
            </div>
            <div className="rounded-2xl bg-accent p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Product code</dt>
              <dd className="mt-1 font-semibold text-primary">{product.id}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <EnquiryActions slug={product.slug} />
          </div>
        </div>
      </section>

      <section className="shell mt-20 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-foreground">Specifications</h2>
          <dl className="mt-5 overflow-hidden rounded-3xl border border-border">
            {product.specs.map(([k, v]: string[], i: number) => (
              <div
                key={k}
                className={`flex flex-wrap justify-between gap-4 px-6 py-4 text-sm ${
                  i % 2 === 0 ? "bg-surface" : "bg-card"
                }`}
              >
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-medium text-foreground">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-12 text-xl font-semibold text-foreground">Features</h2>
          <ul className="mt-5 space-y-3">
            {product.features.map((f: string) => (
              <li key={f} className="flex gap-3 text-sm text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <aside>
          <h2 className="text-xl font-semibold text-foreground">Applications</h2>
          <ul className="mt-5 space-y-2">
            {product.applications.map((a: string) => (
              <li key={a} className="rounded-2xl border border-border bg-card px-4 py-3 text-sm text-foreground">
                {a}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {related.length > 0 ? (
        <section className="shell mt-24">
          <SectionHeading eyebrow="Related Products" title={`More from ${product.category}`} />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {related.map((p: Product) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      ) : null}

      <CTASection />
    </>
  );
}
