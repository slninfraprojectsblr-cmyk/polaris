import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/Sections";
import { CustomSolutionsBanner } from "@/components/product/CustomSolutionsBanner";
import { portfolio } from "@/lib/catalog";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio | Retail Display Projects | Polaris" },
      {
        name: "description",
        content:
          "Retail display projects delivered by Polaris Global Store Corp. — store fixtures, merchandising programs and custom retail solutions.",
      },
      { property: "og:title", content: "Portfolio | Polaris Global Store Corp." },
      { property: "og:description", content: "Featured projects, product gallery highlights and custom manufacturing capabilities." },
    ],
  }),
  component: PortfolioPage,
});

const gallery = [...portfolio, ...portfolio.slice(0, 2).map((p) => ({ ...p, src: p.src }))];

function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Featured projects and commercial retail builds"
        copy="A selection of retail fit-outs, merchandising rollouts and custom programs that show how Polaris supports real buyers."
        image="/images/portfolio-4.jpg"
      />

      <section className="shell mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gallery.map((item, i) => (
          <figure
            key={item.src + i}
            className={`group relative overflow-hidden rounded-3xl shadow-soft ${i % 5 === 0 ? "lg:col-span-2" : ""}`}
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              width={1200}
              height={900}
              className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent p-6">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="text-xs text-white/70">{item.meta}</p>
            </figcaption>
          </figure>
        ))}
      </section>

      <CustomSolutionsBanner catalogueHref="/products#product-catalogue" />
    </>
  );
}
