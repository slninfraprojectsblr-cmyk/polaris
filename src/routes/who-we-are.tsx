import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHeading } from "@/components/layout/Sections";
import { CustomSolutionsBanner } from "@/components/product/CustomSolutionsBanner";

export const Route = createFileRoute("/who-we-are")({
  head: () => ({
    meta: [
      { title: "Who We Are | Polaris Global Store Corp." },
      {
        name: "description",
        content:
          "The story, mission and manufacturing standards behind Polaris Global Store Corp., a Canadian retail supply company with global manufacturing capability.",
      },
      { property: "og:title", content: "Who We Are | Polaris Global Store Corp." },
      {
        property: "og:description",
        content: "Canadian retail supply company: our story, manufacturing network, quality standards and retail focus.",
      },
    ],
  }),
  component: WhoWeArePage,
});

const pillars = [
  {
    title: "Our Story",
    copy: "Polaris was built to solve a simple problem: retail programs need products that look right, perform consistently and arrive on time.",
  },
  {
    title: "Why Polaris",
    copy: "We combine Canadian customer support with a practical sourcing model that helps retail buyers move faster and buy with confidence.",
  },
  {
    title: "Our Manufacturing Network",
    copy: "Long-term manufacturing relationships give us the flexibility to support commercial quality, repeat order volume and custom development.",
  },
  {
    title: "Quality & Compliance",
    copy: "Products are reviewed against agreed specifications so repeat orders stay consistent across programs and seasons.",
  },
  {
    title: "Our Canadian Advantage",
    copy: "Canadian contact, Canadian warehousing and faster communication create a buying process that is easier for North American teams.",
  },
  {
    title: "Industries We Serve",
    copy: "Grocery, pharmacy, big box, convenience, hardware and specialty retail buyers that need dependable merchandising supply.",
  },
];

const stats = [
  { value: "Canadian", label: "Presence" },
  { value: "Global", label: "Network" },
  { value: "Retail", label: "Focus" },
  { value: "Supply", label: "Support" },
];

function WhoWeArePage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="A Canadian retail supply partner with global manufacturing strength"
        copy="Polaris Global Store Corp. is a Canadian company specializing in the design, sourcing, manufacturing and supply of retail merchandising products and store fixtures for businesses across North America."
        image="/images/portfolio-1.jpg"
      />

      <section className="shell mt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow="Our Story" title="A business built around solving retail supply problems" />
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                Polaris started inside the retail supply chain. Our team understood the same recurring issues buyers
                faced again and again: products that looked good on paper but failed on the shelf, inconsistent
                tolerances, and supply timelines that disrupted programs.
              </p>
              <p>
                So we built a supply model around specification, reliability and clear communication. Product families
                are defined for commercial duty, then supported through manufacturing partners and Canadian handling so
                customers can move from concept to delivery with fewer delays.
              </p>
              <p>
                Today Polaris supplies display solutions to retailers, distributors and manufacturers that need a
                practical sourcing partner for both standard product families and custom retail programs.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start">
            {stats.map((s) => (
              <div key={s.label} className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
                <p className="font-display text-3xl font-semibold text-primary">{s.value}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-24 bg-surface py-20">
        <div className="shell">
          <SectionHeading eyebrow="What Defines Us" title="Six commitments behind every order" align="center" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => (
              <article key={p.title} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
                <h3 className="text-base font-semibold text-primary">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CustomSolutionsBanner catalogueHref="/products#product-catalogue" />
    </>
  );
}
