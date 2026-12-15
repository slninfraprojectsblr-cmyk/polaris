import { advantages } from "@/lib/catalog";
import { CardCarousel, CarouselItem } from "./CardCarousel";

export function WhyPolarisCarousel() {
  return (
    <CardCarousel
      eyebrow="Why Polaris"
      title="Local support with an established global manufacturing network"
      copy="We combine Canadian customer service, product development support and reliable supply chain management with trusted international manufacturing relationships."
      label="Polaris advantages"
    >
      {advantages.map((advantage) => (
        <CarouselItem key={advantage.title}>
          <article className="flex w-full flex-col rounded-2xl border border-border bg-transparent p-4">
            <div className="flex items-center gap-3">
              <img src={advantage.icon} alt="" width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0" />
              <h3 className="text-sm font-semibold leading-5 text-foreground">{advantage.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{advantage.copy}</p>
          </article>
        </CarouselItem>
      ))}
    </CardCarousel>
  );
}
