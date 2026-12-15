import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { SectionHeading } from "./Sections";

export function CardCarousel({
  eyebrow,
  title,
  copy,
  label,
  action,
  children,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  label: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const trackId = useId();
  const [canScroll, setCanScroll] = useState({ previous: false, next: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateControls = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const previous = track.scrollLeft > 1;
      const next = track.scrollLeft < maxScroll - 1;
      setCanScroll((current) =>
        current.previous === previous && current.next === next ? current : { previous, next },
      );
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow={eyebrow} title={title} {...(copy ? { copy } : {})} />
        <div className="flex flex-wrap items-center justify-end gap-2">
          {action}
          {canScroll.previous ? (
            <CarouselButton direction="previous" label={label} controls={trackId} onClick={() => scroll(-1)} />
          ) : null}
          {canScroll.next ? (
            <CarouselButton direction="next" label={label} controls={trackId} onClick={() => scroll(1)} />
          ) : null}
        </div>
      </div>

      <ul
        id={trackId}
        ref={trackRef}
        aria-label={label}
        tabIndex={0}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </section>
  );
}

export function CarouselItem({
  children,
  fullWidthOnMobile = false,
}: {
  children: ReactNode;
  fullWidthOnMobile?: boolean;
}) {
  const width = fullWidthOnMobile
    ? "w-full md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]"
    : "w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]";

  return <li className={`flex flex-none snap-start ${width}`}>{children}</li>;
}

export function CarouselCardContent({ image, title }: { image: string; title: string }) {
  return (
    <>
      <img src={image} alt="" loading="lazy" className="block h-auto w-full rounded-t-2xl" />
      <h3 className="flex flex-1 items-center px-3 py-3 text-sm font-semibold leading-5 text-foreground">
        {title}
      </h3>
    </>
  );
}

export const carouselCardClassName =
  "flex w-full flex-col rounded-2xl border border-border bg-card transition-colors hover:border-primary";

function CarouselButton({
  direction,
  label,
  controls,
  onClick,
}: {
  direction: "previous" | "next";
  label: string;
  controls: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`${direction === "previous" ? "Previous" : "Next"} ${label}`}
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
