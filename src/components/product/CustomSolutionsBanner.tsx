import { Link } from "@tanstack/react-router";
import { Clock3 } from "lucide-react";

export function CustomSolutionsBanner() {
  return (
    <section className="shell my-16 md:my-24">
      <div className="relative isolate overflow-hidden rounded-2xl bg-[#052d69] px-5 py-8 text-white sm:px-8 md:flex md:min-h-72 md:items-center md:px-10">
        {/* The compass area of the supplied reference image is shown without its text. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-4 -z-10 aspect-square w-36 opacity-40 md:right-6 md:bottom-auto md:top-1/2 md:w-64 md:-translate-y-1/2 md:opacity-100 lg:right-10 lg:w-72"
          style={{
            backgroundImage: "url('/images/custom-solutions-compass-reference.png')",
            backgroundSize: "265% 103.333%",
            backgroundPosition: "96% 100%",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="relative max-w-xl md:w-[62%]">
          <h2 className="text-2xl font-semibold md:text-3xl">Need Custom Retail Solutions?</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 md:text-base">
            Share your drawings, dimensions or retail program requirements with our team.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link to="/contact" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#052d69] hover:bg-white/90">
              Request a Quote
            </Link>
            <a href="#product-catalogue" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/50 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
              Browse Catalogue
            </a>
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-white/80">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            Quotation within one business day
          </p>
        </div>
      </div>
    </section>
  );
}
