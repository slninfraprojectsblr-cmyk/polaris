import { Link } from "@tanstack/react-router";
import { Clock3 } from "lucide-react";

export function CustomSolutionsBanner() {
  return (
    <section className="shell my-16 md:my-24">
      <div className="grid overflow-hidden rounded-2xl bg-[#082b78] md:bg-white">
        <picture className="col-start-1 row-start-1 block self-center">
          <source media="(max-width: 767px)" srcSet="/images/custom-solutions-mobile.png" width={1122} height={1402} />
          <img
            src="/images/custom-solutions-desktop.png"
            alt=""
            width={1939}
            height={811}
            loading="lazy"
            className="block h-auto w-full"
          />
        </picture>
        <div className="col-start-1 row-start-1 z-10 self-center px-[6%] pt-[22%] pb-[10%] text-white md:w-[60%] md:py-6 md:pl-[4%] md:text-[#052d69]">
          <h2 className="text-[clamp(1.25rem,5.5vw,1.5rem)] font-semibold leading-tight md:text-3xl">Need Custom Retail Solutions?</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 md:text-base md:text-[#30466a]">
            Share your drawings, dimensions or retail program requirements with our team.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 max-[380px]:gap-2">
            <Link to="/contact" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#052d69] hover:bg-white/90 max-[380px]:px-2.5 max-[380px]:text-xs md:bg-primary md:text-white md:hover:bg-secondary">
              Request a Quote
            </Link>
            <a href="#product-catalogue" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/50 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 max-[380px]:px-2.5 max-[380px]:text-xs md:border-primary md:text-primary md:hover:bg-accent">
              Browse Catalogue
            </a>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-white/85 md:text-[#30466a]">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            Quotation within one business day
          </p>
        </div>
      </div>
    </section>
  );
}
