import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Mail, MapPin, Quote } from "lucide-react";
import { SectionHeading } from "@/components/layout/Sections";
import { CategoryCarousel } from "@/components/layout/CategoryCarousel";
import { ProductCard } from "@/components/product/ProductCard";
import {
  advantages,
  categories,
  company,
  featuredProducts,
  officeMapEmbedSrc,
  portfolio,
  testimonials,
} from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Polaris Global Store Corp. | Retail Display Solutions Canada" },
      {
        name: "description",
        content:
          "Canadian retail supply partner for merchandising products, store fixtures and custom retail programs.",
      },
      { property: "og:title", content: "Polaris Global Store Corp. | Retail Display Solutions Canada" },
      {
        property: "og:description",
        content:
          "Premium acrylic displays, shelf pushers and merchandising accessories — supplied across Canada and exported worldwide.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const showPortfolioSection = false;
  return (
    <>
      <section className="sticky top-[117px] z-0 bg-card lg:top-[109px]">
        <div className="grid grid-cols-1 md:grid-cols-[45%_55%]">
          <div className="z-10 col-start-1 row-start-1 flex w-[55%] flex-col items-start justify-center py-3 pl-3 pr-1 sm:pl-6 md:w-auto md:py-8 md:pr-8 md:pl-[max(2rem,calc((100vw_-_80rem)/2_+_1.25rem))]">
            <p className="eyebrow text-[0.625rem] tracking-[0.08em] md:text-[0.6875rem] md:tracking-[0.18em]">
              OUR GLOBAL RETAIL SUPPLY PARTNER
            </p>
            <h1 className="mt-3 text-[clamp(1.125rem,5.6vw,2rem)] font-bold leading-[1.08] text-foreground sm:text-4xl md:mt-5 md:text-3xl xl:text-5xl">
              <span className="block">Retail fixtures and</span>
              <span className="block">merchandising supplies</span>
            </h1>
            <p className="mt-3 text-xs text-muted-foreground sm:text-base md:mt-5 lg:text-lg">
              Built for retail. Delivered globally.
            </p>
            <div className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap md:mt-8 md:gap-3">
              <Link
                to="/products"
                className="inline-flex items-center justify-center min-h-11 gap-2 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-secondary md:px-6 md:py-3 md:text-sm"
              >
                Browse Products
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-accent md:px-6 md:py-3 md:text-sm"
              >
                Request a Quote
              </Link>
            </div>
          </div>
          <picture className="col-start-1 row-start-1 block bg-[#f8f8f8] md:col-start-2">
            <source
              media="(max-width: 767px)"
              srcSet="/images/single-tier-revolving-belt-rack-mobile.png"
              width={1122}
              height={1402}
            />
            <img
              src="/images/single-tier-revolving-belt-rack-hero.png"
              alt="Chrome single-tier revolving belt rack"
              loading="eager"
              fetchPriority="high"
              width={1254}
              height={1254}
              className="block h-auto w-full"
            />
          </picture>
        </div>
      </section>

      <div className="relative z-10 flow-root bg-background">
        <CategoryCarousel categories={categories} />

        <section className="shell mt-24">
          <div className="grid gap-8 rounded-3xl border border-border bg-card p-6 shadow-soft lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
            <div className="flex flex-col justify-between gap-6">
              <div>
                <p className="eyebrow">Contact Us</p>
                <h2 className="mt-3 text-2xl font-semibold text-foreground md:text-4xl">Get in touch</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-border bg-surface p-6">
                  <MapPin className="h-5 w-5 text-secondary" aria-hidden="true" />
                  <h3 className="mt-4 text-sm font-semibold uppercase tracking-wider text-primary">Address</h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground">{company.address}</p>
                </div>
                <div className="rounded-3xl border border-border bg-surface p-6">
                  <Mail className="h-5 w-5 text-secondary" aria-hidden="true" />
                  <h3 className="mt-4 text-sm font-semibold uppercase tracking-wider text-primary">Email</h3>
                  <a href={`mailto:${company.email}`} className="mt-3 block text-base font-semibold text-foreground hover:text-primary">
                    {company.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[20px] border border-border">
              <iframe
                title="Polaris Global Store Corp. office location"
                src={officeMapEmbedSrc}
                loading="lazy"
                className="h-[320px] w-full border-0 md:h-[380px]"
              />
            </div>
          </div>
        </section>

        <section className="shell mt-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Featured Products" title="Specified by merchandising teams across Canada" />
            <Link to="/products" className="text-sm font-semibold text-primary hover:underline">
              View all products →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>

        <section className="shell mt-24">
          <SectionHeading
            eyebrow="Why Polaris"
            title="Local support with an established global manufacturing network"
            copy="We combine Canadian customer service, product development support and reliable supply chain management with trusted international manufacturing relationships."
            align="center"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <div key={a.title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <CheckCircle2 className="h-6 w-6 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-foreground">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{a.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {showPortfolioSection ? (
          <section className="shell mt-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Portfolio" title="Displays we have delivered" />
              <Link to="/portfolio" className="text-sm font-semibold text-primary hover:underline">
                See the full gallery →
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {portfolio.map((item, i) => (
                <figure
                  key={item.src}
                  className={`group relative overflow-hidden rounded-3xl shadow-soft ${i === 0 ? "md:col-span-2" : ""}`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent p-6">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-white/70">{item.meta}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-24 bg-surface py-20">
          <div className="shell">
            <SectionHeading eyebrow="Testimonials" title="What our B2B clients say" align="center" />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {testimonials.map((t) => (
                <blockquote key={t.name} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
                  <Quote className="h-7 w-7 text-accent-foreground/40" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-foreground">{t.quote}</p>
                  <footer className="mt-6 border-t border-border pt-4">
                    <p className="text-sm font-semibold text-primary">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
