import { Link } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";
import type { Category } from "@/lib/catalog";
import { SectionHeading } from "./Sections";

export function CategoryCarousel({ categories }: { categories: Category[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const trackId = useId();
  const [canScroll, setCanScroll] = useState({ previous: false, next: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateControls = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      setCanScroll({
        previous: track.scrollLeft > 1,
        next: track.scrollLeft < maxScroll - 1,
      });
    };

    updateControls();
    track.addEventListener("scroll", updateControls, { passive: true });
    const observer = new ResizeObserver(updateControls);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", updateControls);
      observer.disconnect();
    };
  }, []);

  function scroll(direction: -1 | 1) {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = card.getBoundingClientRect().width + gap;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * distance, behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <section className="shell mt-16">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Our Categories"
          title="Our range"
          copy="Browse the range Polaris supplies for store fixtures, shelf presentation and dependable replenishment."
        />
        <div className="flex shrink-0 gap-2">
          {canScroll.previous ? (
            <CarouselButton direction="previous" controls={trackId} onClick={() => scroll(-1)} />
          ) : null}
          {canScroll.next ? (
            <CarouselButton direction="next" controls={trackId} onClick={() => scroll(1)} />
          ) : null}
        </div>
      </div>

      <ul
        id={trackId}
        ref={trackRef}
        aria-label="Product categories"
        tabIndex={0}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => (
          <li
            key={category.slug}
            className="flex w-[44%] flex-none snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]"
          >
            <Link
              to="/products/$category"
              params={{ category: category.slug }}
              className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary"
            >
              <div className="aspect-4/3 overflow-hidden bg-surface">
                <img
                  src={category.banner}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <h3 className="flex flex-1 items-center px-3 py-3 text-sm font-semibold leading-5 text-foreground">
                {category.name}
              </h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CarouselButton({
  direction,
  controls,
  onClick,
}: {
  direction: "previous" | "next";
  controls: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={direction === "previous" ? "Previous categories" : "Next categories"}
      aria-controls={controls}
      onClick={onClick}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
        focusable="false"
      >
        <path d={direction === "previous" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
      </svg>
    </button>
  );
}
