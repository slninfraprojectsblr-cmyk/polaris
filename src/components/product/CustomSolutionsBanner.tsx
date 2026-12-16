import { Link } from "@tanstack/react-router";
import { Clock3 } from "lucide-react";

export function CustomSolutionsBanner({ catalogueHref = "#product-catalogue" }: { catalogueHref?: string }) {
  return (
    <section className="shell my-16 md:my-24">
      <div className="grid overflow-hidden rounded-2xl bg-white">
        <picture className="col-start-1 row-start-1 block self-center">
          <source media="(max-width: 767px)" srcSet="/images/custom-solutions-mobile-compass-left.png" width={1122} height={1402} />
          <img
            src="/images/custom-solutions-desktop-waves.png"
            alt=""
            width={1939}
            height={811}
            loading="lazy"
            className="block h-auto w-full"
          />
        </picture>
        <div className="col-start-1 row-start-1 z-10 self-center px-[6%] pt-[22%] pb-[10%] text-[#052d69] md:w-[60%] md:py-6 md:pl-[4%]">
          <h2 className="text-[clamp(1.25rem,5.5vw,1.5rem)] font-semibold leading-tight md:text-3xl">Need Custom Retail Solutions?</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#30466a] md:text-base">
            Share your drawings, dimensions or retail program requirements with our team.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 max-[380px]:gap-2">
            <Link to="/contact" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-secondary max-[380px]:px-2.5 max-[380px]:text-xs">
              Request a Quote
            </Link>
            <a href={catalogueHref} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-primary px-4 py-2.5 text-sm font-semibold text-primary hover:bg-accent max-[380px]:px-2.5 max-[380px]:text-xs">
              Browse Catalogue
            </a>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-[#30466a]">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            Quotation within one business day
          </p>
        </div>
      </div>
    </section>
  );
}
