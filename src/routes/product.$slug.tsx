import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/layout/Sections";
import { CustomSolutionsBanner } from "@/components/product/CustomSolutionsBanner";
import { EnquiryActions, ProductCard } from "@/components/product/ProductCard";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInformation } from "@/components/product/ProductInformation";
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

function ProductPage() {
  const { product, related } = Route.useLoaderData();

  return (
    <>
      <section className="shell mt-8">
        <div className="rounded-2xl border border-border bg-white p-4 md:p-6">
          <nav className="text-xs text-muted-foreground" aria-label="Breadcrumb">
            <Link to="/products" className="hover:text-primary">Products</Link>
            <span className="mx-2">/</span>
            <Link to="/products/$category" params={{ category: product.categorySlug }} className="hover:text-primary">
              {product.category}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          <div className="mt-5 grid items-start gap-6 md:grid-cols-2 md:gap-8">
            <ProductGallery key={product.slug} product={product} />
            <div>
              <p className="eyebrow">{product.category}</p>
              <h1 className="mt-2 text-2xl font-semibold leading-tight text-foreground md:text-3xl">{product.name}</h1>
              <p className="mt-2 text-sm text-muted-foreground">SKU: {product.id}</p>
              <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {product.description}
              </p>

              <h2 className="mt-4 text-base font-semibold text-foreground">Product overview</h2>
              <dl className="mt-2 space-y-1 text-sm">
                {[
                  ["Material", product.material],
                  ["Product type", product.type],
                  ...["MOQ", "Lead time"].map((label) => [label, product.specs.find(([key]) => key === label)?.[1]]),
                ].map(([label, value]) => value ? (
                  <div key={label} className="flex justify-between gap-4 rounded-lg px-2 py-2">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-medium text-foreground">{value}</dd>
                  </div>
                ) : null)}
              </dl>

              <div className="mt-5">
                <EnquiryActions slug={product.slug} />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-border pt-5">
            {[
              ["Bulk Orders", "bulk-orders.jpg"],
              ["Custom Sizing", "custom-sizing.jpg"],
              ["Stock Supply", "stock-supply.jpg"],
            ].map(([label, icon]) => (
              <div key={label} className="flex flex-col items-center gap-1 text-center text-xs font-semibold text-foreground sm:text-sm">
                <img src={`/images/product-details/${icon}`} alt="" width={40} height={40} className="h-10 w-10 object-contain mix-blend-multiply" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell mt-8">
        <ProductInformation key={product.slug} product={product} />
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

      <CustomSolutionsBanner catalogueHref="/products#product-catalogue" />
    </>
  );
}
