import { Link } from "@tanstack/react-router";

const logoSrc =
  "https://cdn.shopify.com/s/files/1/0515/1647/3527/files/WhatsApp_Image_2026-08-04_at_23.42.03.jpg?v=1785897796";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Polaris Global Store Corp. home">
      <img
        src={logoSrc}
        alt="Polaris Global Store Corp. logo"
        width={80}
        height={80}
        className="h-20 w-20 shrink-0 object-contain"
      />
    </Link>
  );
}
