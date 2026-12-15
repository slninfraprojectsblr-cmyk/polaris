import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={image}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-linear-to-r from-primary/95 via-primary/85 to-secondary/70" aria-hidden="true" />
      <div className="shell relative py-20 md:py-28">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-white/70">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold text-white md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base text-white/80 md:text-lg">{copy}</p>
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-3 text-2xl font-semibold text-foreground md:text-4xl">{title}</h2>
      {copy ? <p className="mt-4 text-muted-foreground">{copy}</p> : null}
    </div>
  );
}

export function CTASection({ showBrowseCatalogue = true }: { showBrowseCatalogue?: boolean } = {}) {
  return (
    <section className="shell my-24">
      <div className="blue-wash relative overflow-hidden rounded-4xl px-8 py-14 text-center shadow-lift md:px-16 md:py-20">
        <h2 className="text-2xl font-semibold text-white md:text-4xl">Need Custom Retail Solutions?</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/80">
          Send us your drawings, dimensions or a photo of your retail program. Our team returns a full quotation with
          tooling costs and lead times within one business day.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary shadow-soft transition-transform hover:-translate-y-0.5"
          >
            Request a Quote
          </Link>
          {showBrowseCatalogue ? (
            <Link
              to="/products"
              className="rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              Browse Catalogue
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
