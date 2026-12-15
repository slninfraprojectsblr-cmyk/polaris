import { Link } from "@tanstack/react-router";
import { Linkedin, Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/Brand/Logo";
import { categories, company } from "@/lib/catalog";

const showPortfolioLink = false;

const quickLinks = [
  { label: "Home", to: "/" as const },
  { label: "What We Do", to: "/what-we-do" as const },
  { label: "Who We Are", to: "/who-we-are" as const },
  { label: "Portfolio", to: "/portfolio" as const },
  { label: "How To Order", to: "/how-to-order" as const },
  { label: "Contact Us", to: "/contact" as const },
];

const visibleQuickLinks = quickLinks.filter((link) => showPortfolioLink || link.label !== "Portfolio");

const socials = [
  { Icon: Linkedin, label: "LinkedIn" },
  { Icon: Facebook, label: "Facebook" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-xs text-sm text-primary-foreground/75">
            Canadian retail supply company focused on merchandising hardware, store fixtures and custom programs for
            North American buyers.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white/15"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/75">
            {visibleQuickLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Categories</h3>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/75">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/products/$category"
                  params={{ category: c.slug }}
                  className="transition-colors hover:text-white"
                >
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/products" className="font-semibold text-white">
                All Products
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-primary-foreground/75">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`tel:${company.phone.replace(/[^\d+]/g, "")}`} className="hover:text-white">
                {company.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{company.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Polaris Global Store Corp. All rights reserved.</p>
          <p>Mississauga, Ontario · Worldwide export</p>
        </div>
      </div>
    </footer>
  );
}
