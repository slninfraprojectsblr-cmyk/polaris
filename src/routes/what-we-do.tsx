import { createFileRoute, Link } from "@tanstack/react-router";
import { Boxes, Factory, Ruler, Truck, Wrench, LineChart, Globe, ShieldCheck } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/layout/Sections";
import { CustomSolutionsBanner } from "@/components/product/CustomSolutionsBanner";
import { categories } from "@/lib/catalog";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title: "What We Do | Polaris Global Store Corp." },
      {
        name: "description",
        content:
          "Polaris Global Store Corp. helps retailers and procurement teams source retail store fixtures, merchandising solutions and custom manufactured display programs.",
      },
      { property: "og:title", content: "What We Do | Polaris Global Store Corp." },
      {
        property: "og:description",
        content: "Retail display solutions: acrylic risers, display accessories and spiral spring shelf pushers.",
      },
    ],
  }),
  component: WhatWeDoPage,
});

const services = [
  {
    Icon: Boxes,
    title: "Retail Store Fixtures",
    copy: "Merchandising hardware and display components selected for busy retail environments and repeat store use.",
  },
  {
    Icon: Wrench,
    title: "Merchandising Solutions",
    copy: "Shelf-ready systems and fixture accessories that help stores present products cleanly and consistently.",
  },
  {
    Icon: Ruler,
    title: "Custom Product Development",
    copy: "Specification support, sizing and prototype refinement for programs that need something beyond standard stock.",
  },
  {
    Icon: Factory,
    title: "Global Manufacturing",
    copy: "A trusted manufacturing network that supports quality production, scale and dependable program execution.",
  },
  {
    Icon: Truck,
    title: "Canadian Warehousing & Distribution",
    copy: "Inventory staging and shipping support from Canada for faster release and replenishment.",
  },
  {
    Icon: LineChart,
    title: "Import & Supply Chain Management",
    copy: "From source selection to landed delivery, we keep the supply flow organized and predictable.",
  },
  {
    Icon: Globe,
    title: "Private Label & OEM Manufacturing",
    copy: "Brand-specific programs built for retailers, distributors and commercial buyers with repeat order needs.",
  },
  {
    Icon: ShieldCheck,
    title: "Procurement Support",
    copy: "Clear quoting, product guidance and responsive communication for sourcing teams and project buyers.",
  },
];

function WhatWeDoPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Retail supply capability built for demanding store programs"
        copy="Polaris Global Store Corp. supports retail buyers with store fixtures, merchandising solutions, custom development and global manufacturing coordination."
        image="/images/banner-risers.png"
      >
        <Link to="/products" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary">
          Explore Products
        </Link>
        <Link
          to="/contact"
          className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/15"
        >
          Contact Sales
        </Link>
      </PageHero>

      <section className="shell mt-20 grid gap-12 lg:grid-cols-2 lg:items-start">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Our Role"
            title="A commercial partner for sourcing, production and delivery"
            copy="We work with retailers, distributors and brand teams that need product programs specified correctly, manufactured consistently and delivered without surprises."
          />
          <p className="mt-5 text-muted-foreground">
            Every product line is built around commercial duty cycles, repeat restocking and practical procurement
            needs. Stock lines move quickly from Canada, while custom programs run to drawing with sample approval and
            clear production checkpoints.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map(({ Icon, title, copy }) => (
            <div key={title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell mt-24">
        <SectionHeading eyebrow="Product Families" title="What we supply" />
        <div className="mt-8 grid auto-rows-fr gap-5 md:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/products/$category"
              params={{ category: c.slug }}
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift sm:p-6"
            >
              <div className="flex min-h-14 items-start justify-between gap-3">
                <h3 className="pt-1 text-lg font-semibold leading-snug text-foreground">{c.name}</h3>
                <img
                  src={c.banner}
                  alt=""
                  width={56}
                  height={56}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 object-contain"
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <CustomSolutionsBanner catalogueHref="/products#product-catalogue" />
    </>
  );
}
