import { useState } from "react";
import { Pause, Play, Quote } from "lucide-react";
import { testimonials } from "@/lib/catalog";
import { SectionHeading } from "./Sections";

export function TestimonialMarquee() {
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const paused = userPaused || hovered || pressed || keyboardFocused;

  return (
    <section id="testimonials" className="shell mt-16 scroll-mt-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Testimonials" title="What our B2B clients say" />
        <button
          type="button"
          onClick={() => setUserPaused(!paused)}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-primary hover:bg-accent motion-reduce:hidden"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          {paused ? "Play animation" : "Pause animation"}
        </button>
      </div>

      <div
        className="testimonial-viewport mt-6"
        data-paused={paused}
        tabIndex={0}
        role="region"
        aria-label="Client testimonials"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" || event.pointerType === "pen") {
            setHovered(true);
          }
        }}
        onPointerLeave={() => setHovered(false)}
        onFocus={(event) => setKeyboardFocused(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => setKeyboardFocused(false)}
        onPointerDown={(event) => {
          setPressed(true);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onLostPointerCapture={() => setPressed(false)}
      >
        <div className="testimonial-track">
          {[false, true].map((duplicate) => (
            <div key={String(duplicate)} className="testimonial-group" aria-hidden={duplicate || undefined}>
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="flex w-[100cqw] max-w-96 shrink-0 flex-col rounded-2xl border border-border bg-card p-5 sm:w-88"
                >
                  <Quote className="h-6 w-6 text-primary/60" aria-hidden="true" />
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground">{testimonial.quote}</p>
                  <footer className="mt-4 border-t border-border pt-3">
                    <p className="text-sm font-semibold text-primary">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
