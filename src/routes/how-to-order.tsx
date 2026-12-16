import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/Sections";
import { CustomSolutionsBanner } from "@/components/product/CustomSolutionsBanner";
import { orderSteps } from "@/lib/catalog";

export const Route = createFileRoute("/how-to-order")({
  head: () => ({
    meta: [
      { title: "How To Order | Polaris Global Store Corp." },
      {
        name: "description",
        content:
          "A clear procurement process for retail buyers: discuss requirements, develop the product, sample, manufacture, inspect and deliver.",
      },
      { property: "og:title", content: "How To Order | Polaris Global Store Corp." },
      { property: "og:description", content: "A straightforward purchasing process for B2B retail supply." },
    ],
  }),
  component: HowToOrderPage,
});

function HowToOrderPage() {
  return (
    <>
      <PageHero
        eyebrow="How To Order"
        title="A straightforward procurement process"
        copy="Polaris works on a quotation basis, with clear checkpoints for requirements, sampling, manufacturing, inspection and delivery."
        image="/images/banner-pushers.jpg"
      />

      <section className="shell mt-16">
        <ol className="relative space-y-8 border-l-2 border-accent pl-8">
          {orderSteps.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="absolute -left-[2.85rem] grid h-9 w-9 place-items-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <h2 className="text-lg font-semibold text-foreground">{step.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CustomSolutionsBanner catalogueHref="/products#product-catalogue" />
    </>
  );
}
