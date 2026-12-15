import { Link } from "@tanstack/react-router";
import type { Category } from "@/lib/catalog";
import { CardCarousel, CarouselCardContent, CarouselItem, carouselCardClassName } from "./CardCarousel";

export function CategoryCarousel({ categories }: { categories: Category[] }) {
  return (
    <CardCarousel
      eyebrow="Our Categories"
      title="Our range"
      copy="Browse the range Polaris supplies for store fixtures, shelf presentation and dependable replenishment."
      label="categories"
    >
      {categories.map((category) => (
        <CarouselItem key={category.slug}>
          <Link
            to="/products/$category"
            params={{ category: category.slug }}
            className={carouselCardClassName}
          >
            <CarouselCardContent image={category.banner} title={category.name} />
          </Link>
        </CarouselItem>
      ))}
    </CardCarousel>
  );
}
