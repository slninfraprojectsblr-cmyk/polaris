import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, SectionHeading } from "@/components/layout/Sections";
import { CustomSolutionsBanner } from "@/components/product/CustomSolutionsBanner";
import { ProductCard } from "@/components/product/ProductCard";
import { getCategory, type Product } from "@/lib/catalog";

export const Route = createFileRoute("/products/$category")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Category unavailable | Polaris" }, { name: "robots", content: "noindex" }] };
    }
    const { category } = loaderData;
    return {
      meta: [
        { title: `${category.name} | Polaris Global Store Corp.` },
        { name: "description", content: category.description },
        { property: "og:title", content: `${category.name} | Polaris Global Store Corp.` },
        { property: "og:description", content: category.description },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();

  return (
    <>
      <PageHero eyebrow={category.tagline} title={category.name} copy={category.description} image={category.banner} />

      <section className="shell mt-16">
        <SectionHeading
          eyebrow="Product family"
          title={`${category.name} range`}
          copy="Review the available product family and request a quotation for volumes, specifications or custom requirements."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {category.products.map((p: Product) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <CustomSolutionsBanner catalogueHref="/products#product-catalogue" />
    </>
  );
}
