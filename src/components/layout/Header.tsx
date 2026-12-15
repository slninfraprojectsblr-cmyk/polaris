import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, ChevronDown, Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/Brand/Logo";
import { categories, company } from "@/lib/catalog";
import { useWishlist } from "@/hooks/useWishlist";

const showPortfolioLink = false;

const links = [
  { label: "Home", to: "/" },
  { label: "What We Do", to: "/what-we-do" },
  { label: "Who We Are", to: "/who-we-are" },
  { label: "Products", to: "/products", mega: true },
  { label: "Portfolio", to: "/portfolio" },
  { label: "How To Order", to: "/how-to-order" },
  { label: "Contact Us", to: "/contact" },
] as const;

const visibleLinks = links.filter((link) => showPortfolioLink || link.label !== "Portfolio");

export function Header() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-primary text-primary-foreground">
        <div className="shell flex h-9 items-center justify-between text-xs">
          <p className="hidden sm:block">Canadian retail supply partner with global manufacturing strength</p>
          <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2 font-semibold">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {company.phone}
          </a>
        </div>
      </div>

      <div
        className={`border-b border-border bg-background/95 backdrop-blur transition-shadow ${
          scrolled ? "shadow-soft" : ""
        }`}
      >
        <div className="shell hidden h-18 items-center justify-between gap-4 py-3 lg:flex">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {visibleLinks.map((link) =>
              "mega" in link && link.mega ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setMega(true)}
                  onMouseLeave={() => setMega(false)}
                >
                  <Link
                    to={link.to}
                    className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-primary"
                    activeProps={{ className: "text-primary bg-accent" }}
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {mega ? (
                    <div className="absolute left-1/2 top-full w-[52rem] -translate-x-1/2 pt-3">
                      <div className="grid grid-cols-3 gap-6 rounded-3xl border border-border bg-popover p-6 shadow-lift">
                        {categories.map((cat) => (
                          <div key={cat.slug}>
                            <Link
                              to="/products/$category"
                              params={{ category: cat.slug }}
                              className="font-display text-sm font-semibold text-primary hover:underline"
                            >
                              {cat.name}
                            </Link>
                            <p className="mt-1 text-xs text-muted-foreground">{cat.tagline}</p>
                            <ul className="mt-3 space-y-1.5">
                              {cat.products.slice(0, 6).map((p) => (
                                <li key={p.slug}>
                                  <Link
                                    to="/product/$slug"
                                    params={{ slug: p.slug }}
                                    className="text-sm text-muted-foreground transition-colors hover:text-secondary"
                                  >
                                    {p.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-primary"
                  activeProps={{ className: "text-primary bg-accent" }}
                  activeOptions={{ exact: link.to === "/" }}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/wishlist"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-accent"
              aria-label={`Wishlist, ${count} items`}
            >
              <Heart className="h-4.5 w-4.5" aria-hidden="true" />
              {count > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-secondary px-1 text-[0.65rem] font-bold text-secondary-foreground">
                  {count}
                </span>
              ) : null}
            </Link>
            <Link
              to="/contact"
              className="hidden rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground shadow-soft transition-colors hover:bg-primary md:inline-flex"
            >
              Request Quote
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div className="shell grid h-20 grid-cols-[auto_1fr_auto] items-center gap-3 py-3 lg:hidden">
          <Link
            to="/wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-accent"
            aria-label={`Wishlist, ${count} items`}
          >
            <Heart className="h-4.5 w-4.5" aria-hidden="true" />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-secondary px-1 text-[0.65rem] font-bold text-secondary-foreground">
                {count}
              </span>
            ) : null}
          </Link>

          <div className="flex justify-center">
            <div className="origin-center scale-75">
              <Logo />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open ? (
          <div className="border-t border-border bg-background lg:hidden">
            <nav className="shell flex flex-col gap-1 py-4" aria-label="Mobile">
              {visibleLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-accent"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 rounded-2xl bg-accent p-3">
                <p className="eyebrow">Product Families</p>
                <ul className="mt-2 space-y-2">
                  {categories.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        to="/products/$category"
                        params={{ category: cat.slug }}
                        onClick={() => setOpen(false)}
                        className="text-sm font-medium text-primary"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
