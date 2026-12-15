import catalog from "@/data/catalog.json";

export type Category = (typeof catalog.categories)[number];
export type Product = Category["products"][number];

export const company = catalog.company;
export const officeMapEmbedSrc =
  "https://www.openstreetmap.org/export/embed.html?bbox=-79.7600%2C43.5750%2C-79.7200%2C43.6200&layer=mapnik&marker=43.5977015%2C-79.7456566";

function isDraftProduct(product: Product) {
  return (product as Product & { status?: string }).status === "draft";
}

export const categories: Category[] = catalog.categories
  .map((category) => ({
    ...category,
    products: category.products.filter((product) => !isDraftProduct(product)),
  }))
  .filter((category) => category.products.length > 0);

export const allProducts: Product[] = categories.flatMap((c) => c.products);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(slug: string) {
  return allProducts.find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, limit = 4) {
  return allProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, limit);
}

export const featuredProducts = allProducts.filter((p) => p.featured).slice(0, 8);

export const industries = [
  "Grocery Retail",
  "Pharmacy",
  "Big Box Retail",
  "Home Improvement",
  "Convenience Stores",
  "Specialty Retail",
  "Warehouse Clubs",
  "Distributors",
  "Brand Rollouts",
  "Custom Programs",
];

export const advantages = [
  {
    title: "Canadian Company",
    icon: "/images/why-polaris/canadian-company.png",
    copy: "Local customer support, Canadian warehousing and responsive communication for North American buyers.",
  },
  {
    title: "Global Manufacturing Network",
    icon: "/images/why-polaris/global-manufacturing-network.png",
    copy: "Long-term manufacturing relationships that support reliable quality, capacity and competitive pricing.",
  },
  {
    title: "Product Development",
    icon: "/images/why-polaris/product-development.png",
    copy: "Engineering, prototyping and production support to turn retail ideas into commercially ready products.",
  },
  {
    title: "Reliable Supply Chain",
    icon: "/images/why-polaris/reliable-supply-chain.png",
    copy: "Source, import and inventory management handled end to end so programs stay on schedule.",
  },
  {
    title: "Retail Focus",
    icon: "/images/why-polaris/retail-focus.png",
    copy: "Solutions built around grocery, pharmacy, convenience, hardware and specialty retail operations.",
  },
  {
    title: "Quality & Compliance",
    icon: "/images/why-polaris/quality-compliance.png",
    copy: "Commercial-grade inspection standards designed to support repeat ordering and consistent execution.",
  },
  {
    title: "Procurement Support",
    icon: "/images/why-polaris/procurement-support.png",
    copy: "A practical buying process for sourcing teams, project managers and retail procurement groups.",
  },
];

export const portfolio = [
  { src: "/images/portfolio-1.jpg", title: "Cosmetics & jewelry retail fit-out", meta: "Acrylic riser program · Ontario" },
  { src: "/images/portfolio-2.jpg", title: "Supermarket shelf management rollout", meta: "1,200 pusher lanes · National grocery" },
  { src: "/images/portfolio-3.jpg", title: "POP display and signage build", meta: "Acrylic holders + fasteners · Quebec" },
  { src: "/images/portfolio-4.jpg", title: "Museum and exhibition pedestals", meta: "Custom acrylic cases · Alberta" },
];

export const testimonials = [
  {
    quote:
      "Polaris re-planogrammed our beverage aisles with spring pushers and our facings stayed full through peak season. Fewer labour hours, better sell-through.",
    name: "Marc Delisle",
    role: "Category Manager, regional grocery chain",
  },
  {
    quote:
      "We needed 4,000 custom acrylic risers for a national cosmetics launch on a tight window. Drawings Monday, samples Thursday, full production on schedule.",
    name: "Priya Raman",
    role: "Retail Marketing Director, beauty distributor",
  },
  {
    quote:
      "Consistent tolerances on their push rivets meant our display assembly line stopped jamming. That alone paid for the switch.",
    name: "Dave Kowalczyk",
    role: "Operations Lead, POP display manufacturer",
  },
];

export const orderSteps = [
  { title: "Discuss Your Requirements", copy: "Share the category, quantities, dimensions and retail program you want to build." },
  { title: "Product Development", copy: "We refine the specification, finishes and packaging around your operating needs." },
  { title: "Sampling", copy: "Receive samples or mockups for review before the order moves into production." },
  { title: "Manufacturing", copy: "Approved programs are produced through our trusted manufacturing network." },
  { title: "Quality Inspection", copy: "Products are checked against agreed standards before shipment is released." },
  { title: "Canadian Warehousing", copy: "Inventory can be staged in Canada for faster release and repeat replenishment." },
  { title: "Delivery Across North America", copy: "We coordinate freight and delivery for stores, DCs and distribution partners." },
];
